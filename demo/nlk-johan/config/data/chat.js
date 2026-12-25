window.chatConfig = {
    enabled: 1,

    provider: {
        intergram: { enabled: 1 },
        whatsapp: { enabled: 0 }
    },

    intergram: {
        id: "699035254",

        messages: {
            titleClosed: 'Chat Admin',
            titleOpen: 'Chat Admin',
            introMessage: 'Halo! Ada yang bisa kami bantu?',
            autoResponse: 'Pesan terkirim, mohon tunggu balasan admin...',
            autoNoResponse: 'Admin sedang offline, silakan tinggalkan pesan.',
        }
    },
    whatsapp: {
        number: "628123456789",
        message: "Halo admin, butuh bantuan!"
    }
};
