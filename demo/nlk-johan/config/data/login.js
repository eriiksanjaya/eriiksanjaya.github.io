window.loginConfig = {
    defaultForm: 0,

    optionLogin: {
        enabled: 0
    },

    voucher: {
        value: "default",
        type: "text"
    },

    member: {
        value: "default",
        type: "text"
    },

    scan_qrcode: {
        enabled: 1,
        url: "https://eriiksanjaya.github.io/qr"
    },

    redirect: {
        enabled: 0,
        url: "https://youtube.com",
    },

    error_timeout: 5,

    label: {
        menu: {
            voucher: "Voucher",
            member: "Member",
            trial: "Trial",
            scan: "Scan QR",
        },
        title: {
            voucher: "Login Internet",
            member: "Member",
            trial: "Trial",
            scan: "Scan QR",
        },
        subtitle: {
            voucher: "Masukkan kode akses kamu",
            member: "Login dengan akun member anda",
            trial: "Nikmati akses internet gratis",
            scan: "Pindai kode QR untuk login",
        },
        button: {
            login: "Login",
            logout: "Logout",
            scan: "Scan QR",
            trial: "Coba Gratis",
        },
        form: {
            voucher_placeholder: "Kode Voucher",
            member_placeholder: "Username",
            password_placeholder: "Password",
            trial_instruction: "Nikmati akses internet gratis berkecepatan tinggi.",
            scan_instruction: "Pindai kode QR dari layar device lain",
        },
        separator: {
            enabled: 0,
            text: "Secure Connection"
        },
        badges: {
            enabled: 0,
            stable: {
                enabled: 1,
                text: "Stable"
            },
            unlimited: {
                enabled: 1,
                text: "Unlimited"
            },
            fast: {
                enabled: 1,
                text: "Fast"
            }
        },
    }
};
