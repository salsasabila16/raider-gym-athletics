export const telHref = (phone) => `tel:${phone.replace(/[^0-9+]/g, '')}`

export const mailtoHref = (email) => `mailto:${email}`

export const whatsappHref = (number) => `https://wa.me/${number}`
