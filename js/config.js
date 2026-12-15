/**
 * HA Property — Central Site Configuration
 * ------------------------------------------------------------
 * Replace the placeholder contact details below before launch.
 * All WhatsApp links, tel: links, and footer details read from here.
 */
window.HA_CONFIG = {
  brandName: 'HA Property',
  city: 'Bengaluru',
  siteUrl: 'https://ha-property-ampex1.vercel.app',

  // Configurable WhatsApp & Phone (Use international format without '+' for WhatsApp)
  // PLACEHOLDER: Replace with your verified business WhatsApp number before production launch
  whatsappNumber: '918000000000',
  phoneDisplay: '+91 80 0000 0000',
  phoneHref: 'tel:+918000000000',
  email: 'hello@haproperty.in',
  officeAddress: 'Bengaluru, Karnataka, India',
  officeHours: 'Monday to Saturday, 10:00 AM to 7:00 PM',
  isSampleContact: true,


  getWhatsAppUrl: function (customMessage) {
    var num = String(this.whatsappNumber || '').replace(/\D/g, '');
    var msg = customMessage || 'Hello HA Property, I would like to enquire about properties in Bengaluru.';
    return 'https://wa.me/' + num + '?text=' + encodeURIComponent(msg);
  }
};
