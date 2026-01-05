// src/utils/whatsapp.ts

export const sendWhatsAppMessage = (data: { 
  name?: string; 
  email?: string; 
  message?: string; 
  phone?: string; 
  type: 'contact' | 'oferta' 
}) => {
  const yourPhone = "40722340899"; // Numărul tău de telefon
  let text = "";

  if (data.type === 'contact') {
    // Mesaj formatat pentru formularul de contact
    text = `🚀 *CERERE CONTACT NOUĂ*%0A%0A` +
           `👤 *Nume:* ${data.name}%0A` +
           `📧 *Email:* ${data.email}%0A` +
           `📝 *Mesaj:* ${data.message}`;
  } else {
    // Mesaj formatat pentru cererea rapidă de ofertă
    text = `💰 *CERERE OFERTĂ RAPIDĂ*%0A%0A` +
           `📞 *Telefon client:* ${data.phone}%0A` +
           `🏗️ *Interes:* Construcții / Termoizolații / Finisaje`;
  }

  // Deschiderea link-ului în tab nou
  window.open(`https://wa.me/${yourPhone}?text=${text}`, '_blank');
};