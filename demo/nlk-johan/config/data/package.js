window.packageConfig = {
    enabled: 1,

    default: 'voucher',

    title: "Paket Internet",
    subtitle: "Pilihan paket terbaik untuk kebutuhan koneksi internet Anda",

    tabs: {
        enabled: 0,

        labels: {
            voucher: "Voucher",
            member: "Member"
        }
    },

    // Data - Voucher
    voucher: [
        { validity: "1 Hari", name: "", devices: "1 Device", price: "Rp 4000", badge: "BASIC", link: "" },
        { validity: "7 Hari", name: "", devices: "1 Device", price: "Rp 25.000", badge: "PRO", link: "" },
        { validity: "30 Hari", name: "", devices: "1 Device", price: "Rp 70.000", badge: "MAX", link: "" }
    ],

    // Data - Member
    member: [
        { validity: "7 Hari", name: "20GB", devices: "3 Device", price: "Rp 25.000", badge: "PRO", link: "" },
        { validity: "30 Hari", name: "50GB", devices: "5 Device", price: "Rp 50.000", badge: "MAX", link: "" }
    ],

    buyButton: {
        enabled: 1,
        title: "Beli",
        link: "https://wa.me/6281284999209",
        text: "Halo admin, saya mau beli paket"
    }
};
