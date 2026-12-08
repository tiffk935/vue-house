const caseName = "研森"

export default {
    caseid: "c6fca186-f67f-4ed8-8697-32026bdc3510",
    address: "台南市崇賢一路22號",
    googleSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3673.7070353762533!2d120.21873859999998!3d22.9610141!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x346e759101794e39%3A0xaeff4fd1e7f2927d!2z5riF5pmv6bqf56CU5qOuLeW7uuevieW3peWcsA!5e0!3m2!1szh-TW!2stw!4v1743472817360!5m2!1szh-TW!2stw",
    googleLink: "https://maps.app.goo.gl/TEV4NY3hfKJSu4FPA",
    phone: "06-2899-777",
    fbLink: "https://www.facebook.com/MORIARCHITECTURE",
    fbMessage: "https://m.me/MORIARCHITECTURE",
    caseName: caseName,
    houseInfos: [
        ["投資興建", "清景祥資產有限公司"],
        ["廣告代銷", "清景祥資產有限公司"],
        ["建造執照", "(110)南工造字第03182-01號"],
        ["結構安全", "崇安結構"],
        ["公設設計", "常季設計"],
        ["園藝設計", "方極景觀"],
        ["基地面積", "約2389坪"],
        ["規劃坪數", "約22-41坪"],
    ],
    gtmCode: ["GTM-NDGMSK5", "GTM-M87MK5M","GTM-5PZX6B6G"], // 可放置多個
    recaptcha_site_key_v2: "6LfGUjEaAAAAANYvhZQx5imGm23pRt0V-rOvkpNC", //主2
    //recaptcha_site_key_v2: "6Lep-78UAAAAAMaZLtddpvpixEb8cqu7v7758gLz", //主1
    //recaptcha_site_key_v2: "6LdbrqAmAAAAAPj2D_6cBbflea1livK9Uud4FGmN", //主3
    // recaptcha_site_key_v2: "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI", //testkey
    recaptcha_site_key: "6Lck-L8UAAAAABxfvNA1NJuBrdl3iLFc3GkudC8s", // recaptcha v3
    recaptcha_user_token: "6Lck-L8UAAAAAIcvenwGDl8_Q1tKbrEYsKuriePa",
    order: {
        title: "預約賞屋",
        subTitle: "",
    },
    // 控制表單欄位
    //性別
    formConfig: {
        gender: {
            enabled: false,    // ✅ 控制顯示 / 隱藏
            required: false    // ✅ 是否必填（通常不會必填）
        }
    },
    selectFields: {
        room_type: {
            type: "select",
            hold: "需求房型",
            option: ["兩房", "三房"],
            required: false,
        },
    },
    //縣市地區
    locationConfig: {
        city: {
            enabled: true,
            required: false
        },
        area: {
            enabled: true,     // ⚠️ 不能單獨 true
            required: false
        }
    },
    navList: [
        {
            name: "JIA 地段",
            target: ".s2",
            offset: "",
        },
        {
            name: "JIA 品牌",
            target: ".s4",
            offset: "",
        },
        {
            name: "JIA 美學",
            target: ".s6",
            offset: "",
        },
        {
            name: "愛・JIA 人",
            target: ".order",
            offset: "",
        },
    ],
}