import { NextResponse } from 'next/server';

const WEB3FORMS_KEY = '5ef1de03-3121-497f-9a8d-6fdac001129a';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      name = '',
      phone = '',
      email = '',
      service = 'General Inquiry',
      website = '',
      budget = '',
      sourcePage = '/company/contact',
      message = '',
      botTrap = '',
    } = body;

    // Silent drop for automated spam bots
    if (typeof botTrap === 'string' && botTrap.trim() !== '') {
      return NextResponse.json({ success: true, message: 'Received.' });
    }

    if (!String(name).trim() || !String(phone).trim()) {
      return NextResponse.json(
        { success: false, message: 'Name and Phone / WhatsApp number are required.' },
        { status: 400 }
      );
    }

    const cleanDigits = String(phone).replace(/\D/g, '');
    if (cleanDigits.length < 7 || cleanDigits.length > 15) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid mobile or WhatsApp number.' },
        { status: 400 }
      );
    }

    console.log('--- NEW DIGITACURVE INQUIRY ---', {
      timestamp: new Date().toISOString(),
      name,
      phone,
      email,
      service,
      website,
      budget,
      sourcePage,
    });

    // Performance-marketing client script already dispatches to Web3Forms directly
    if (email === 'verified-lead@digitacurve.com' || body.skipWeb3Forms) {
      return NextResponse.json({
        success: true,
        message: 'Inquiry logged successfully.',
      });
    }

    const web3Res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: `New Digitacurve Organic Lead: ${name} (${service})`,
        from_name: 'Digitacurve Website Inquiry',
        name: String(name).trim(),
        phone: String(phone).trim(),
        email: String(email).trim() || 'Not provided',
        service: String(service).trim(),
        website: String(website).trim() || 'Not provided',
        budget: String(budget).trim() || 'Not specified',
        source_page: String(sourcePage).trim(),
        traffic_channel: 'Organic Search / Direct Website',
        message: String(message).trim() || 'Requested a consultation / audit.',
      }),
    });

    const web3Data = await web3Res.json().catch(() => ({}));
    if (!web3Res.ok || !web3Data.success) {
      console.error('Web3Forms delivery error:', web3Res.status, web3Data);
      return NextResponse.json(
        {
          success: false,
          message: 'Could not send form right now. Please connect directly on WhatsApp below.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Inquiry received successfully! Rishabh Jaiswal will reach out shortly.',
    });
  } catch {
    return NextResponse.json(
      { success: false, message: 'Server error processing inquiry. Please try WhatsApp below.' },
      { status: 500 }
    );
  }
}
