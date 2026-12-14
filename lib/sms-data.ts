export type Message = {
    id: string;
    from: "them" | "me";
    text: string;
    time: string;
    hasLink?: boolean;
    linkUrl?: string;
    linkText?: string;
};

export type Conversation = {
    id: string;
    sender: string;
    phone?: string;
    avatar: string;
    date: string;
    preview: string;
    unread: boolean;
    isKnown: boolean;
    isPhishing: boolean;
    isJunk: boolean;
    isDeleted: boolean;
    messages: Message[];
};

// ─── DATA ─────────────────────────────────────────────
export const INITIAL_CONVERSATIONS: Conversation[] = [
    {
        id: "1", sender: "AIS", avatar: "A", date: "เมื่อวาน", isKnown: true,
        isPhishing: false, isJunk: false, isDeleted: false, unread: false,
        preview: "ค่าบริการของ 225บ. 5G 5GB และเน็ต 10Mbps 115GB WiFi 30วัน จะถูกคิดค่าบริการ...",
        messages: [
            { id: "m1", from: "them", text: "ค่าบริการของคุณ 225บ. 5G 5GB และเน็ต 10Mbps 115GB WiFi 30วัน จะถูกคิดค่าบริการวันที่ 1 พ.ย. นี้ กรุณาตรวจสอบรายการได้ที่แอป myAIS", time: "เมื่อวาน 09:00" },
        ],
    },
    {
        id: "2", sender: "SPayLater", avatar: "S", date: "วันอาทิตย์", isKnown: true,
        isPhishing: false, isJunk: false, isDeleted: false, unread: false,
        preview: "SPayLater ยอดชำระ 2,781.52 บาท กำหนดชำระในวันนี้ ขออภัยหากชำระแล้ว",
        messages: [
            { id: "m1", from: "them", text: "SPayLater ยอดชำระ 2,781.52 บาท กำหนดชำระในวันนี้ ขออภัยหากชำระแล้ว กรุณาตรวจสอบที่แอป Shopee", time: "อา. 10:30" },
        ],
    },

    {
        id: "4", sender: "CHUBB", avatar: "C", date: "27/10/69", isKnown: true,
        isPhishing: false, isJunk: false, isDeleted: false, unread: true,
        preview: "บมจ.ชับบ์สามัคคีประกันภัย ได้ดำเนินการยกเลิกกรมธรรมฯ เลขที่ A50TH******4298 เรียบร้อย",
        messages: [
            { id: "m1", from: "them", text: "บมจ.ชับบ์สามัคคีประกันภัย ได้ดำเนินการยกเลิกกรมธรรมฯ เลขที่ A50TH******4298 เรียบร้อยแล้ว หากมีข้อสงสัยติดต่อ 02-611-4600", time: "27 ต.ค. 14:00" },
        ],
    },
    {
        id: "5", sender: "OTP_SMS", avatar: "O", date: "27/10/69", isKnown: true,
        isPhishing: false, isJunk: false, isDeleted: false, unread: true,
        preview: "InblackM รหัส OTP ของคุณคือ 371597. (Ref: 91D1Q) Valid for 5 minutes.",
        messages: [
            { id: "m1", from: "them", text: "InblackM รหัส OTP ของคุณคือ 371597. (Ref: 91D1Q) Valid for 5 minutes. Do not share this code with anyone.", time: "27 ต.ค. 15:45" },
        ],
    },
    {
        id: "6", sender: "My Lotus's", avatar: "L", date: "21/10/69", isKnown: true,
        isPhishing: false, isJunk: false, isDeleted: false, unread: true,
        preview: "ด่วน!ส่วนลดแรง40บ.เมื่อช้อป250บ.ของคุณเรวัตร หมดอายุ31ต.ค.69นี้! คูปองในโตสัแอปฯ",
        messages: [
            { id: "m1", from: "them", text: "ด่วน!ส่วนลดแรง40บ.เมื่อช้อป250บ.ของคุณเรวัตร หมดอายุ31ต.ค.69นี้! คูปองในโลตัสแอปฯ ", time: "21 ต.ค. 16:10", hasLink: true, linkUrl: "https://l.lotuss.com/tht" },
        ],
    },
    {
        id: "7", sender: "Krungsri", avatar: "K", date: "8/10/69", isKnown: true,
        isPhishing: false, isJunk: false, isDeleted: false, unread: false,
        preview: "สวัสดิการอาจไม่พอ เพิ่มความอุ่นใจด้วยประกันอุบัติเหตุ พีเอ พร้อม มอบเงินให้คนที่คุณรัก สูง...",
        messages: [
            { id: "m1", from: "them", text: "สวัสดิการอาจไม่พอ เพิ่มความอุ่นใจด้วยประกันอุบัติเหตุ พีเอ พร้อม มอบเงินให้คนที่คุณรักสูงถึง 300,000 บาท ดูรายละเอียดได้ที่: ", time: "8 ต.ค. 11:00", hasLink: true, linkUrl: "https://www.krungsri.com/insurance" },
        ],
    },
    {
        id: "8", sender: "TrueMoney", avatar: "T", date: "8/10/69", isKnown: true,
        isPhishing: false, isJunk: false, isDeleted: false, unread: false,
        preview: "คุณได้รับเงิน 500 บาท จาก TrueMoney Wallet เรียบร้อยแล้ว",
        messages: [
            { id: "m1", from: "them", text: "คุณได้รับเงิน 500 บาท จาก TrueMoney Wallet เรียบร้อยแล้ว ยอดคงเหลือ 1,250.00 บาท", time: "8 ต.ค. 14:30" },
        ],
    },
    {
        id: "9", sender: "แพท เพื่อนสนิท", phone: "+66 89-876-5432", avatar: "P", date: "7/10/69", isKnown: true,
        isPhishing: false, isJunk: false, isDeleted: false, unread: false,
        preview: "แกว่างมั้ย เย็นนี้ไปกินข้าวด้วยกันได้มั้ย?",
        messages: [
            { id: "m1", from: "them", text: "แกว่างมั้ย เย็นนี้ไปกินข้าวด้วยกันได้มั้ย?", time: "7 ต.ค. 17:00" },
            { id: "m2", from: "me", text: "ได้เลย! ไปที่ไหนดี?", time: "7 ต.ค. 17:10" },
            { id: "m3", from: "them", text: "ไปร้านหมูกระทะแถวบ้านแกดีมั้ย เปิดใหม่อร่อยมาก", time: "7 ต.ค. 17:12" },
            { id: "m4", from: "me", text: "โอเค เจอกัน 6 โมงนะ", time: "7 ต.ค. 17:15" },
        ],
    },
    {
        id: "10", sender: "SCB", avatar: "S", date: "5/10/69", isKnown: true,
        isPhishing: false, isJunk: false, isDeleted: false, unread: false,
        preview: "SCB: รายการโอนเงิน 2,500.00 บาท ไปยัง บ/ช ****5678 สำเร็จ",
        messages: [
            { id: "m1", from: "them", text: "SCB: รายการโอนเงิน 2,500.00 บาท ไปยัง บ/ช ****5678 สำเร็จ เวลา 14:32 น. คงเหลือ 15,430.50 บาท", time: "5 ต.ค. 14:32" },
        ],
    },
    // PHISHING 1
    {
        id: "p1", sender: "+66 94-666-8466", avatar: "?", date: "27/10/69", isKnown: false,
        isPhishing: true, isJunk: false, isDeleted: false, unread: true,
        preview: "0946668466 พยายามติดต่อคุณ เวลา18:42น. This number tried to contact...",
        messages: [
            { id: "m1", from: "them", text: "ด่วน! บัญชีธนาคารของคุณถูกระงับชั่วคราว กรุณายืนยันตัวตนภายใน 24 ชั่วโมง เพื่อปลดล็อกบัญชี คลิกที่นี่:", time: "27 ต.ค. 18:42", hasLink: true, linkUrl: "http://thai-bank-verify.com/unlock" },
        ],
    },
    {
        id: "11", sender: "LINE", avatar: "L", date: "4/10/69", isKnown: true,
        isPhishing: false, isJunk: false, isDeleted: false, unread: false,
        preview: "LINE: รหัส OTP สำหรับเข้าสู่ระบบคือ 849302 อย่าแชร์รหัสนี้กับใคร",
        messages: [
            { id: "m1", from: "them", text: "LINE: รหัส OTP สำหรับเข้าสู่ระบบคือ 849302 อย่าแชร์รหัสนี้กับใคร หมดอายุใน 5 นาที", time: "4 ต.ค. 09:00" },
        ],
    },
    // PHISHING 2
    {
        id: "p2", sender: "KBANK-Alert", avatar: "K", date: "3/10/69", isKnown: false,
        isPhishing: true, isJunk: false, isDeleted: false, unread: true,
        preview: " ตรวจพบการเข้าสู่ระบบผิดปกติ กรุณายืนยันข้อมูลบัตรเครดิตของคุณทันที",
        messages: [
            { id: "m1", from: "them", text: "KBANK แจ้งเตือน: ตรวจพบการเข้าสู่ระบบผิดปกติในบัญชีของคุณ กรุณายืนยันข้อมูลบัตรเครดิตทันทีที่:", time: "3 ต.ค. 11:15", hasLink: true, linkUrl: "http://kbank-secure-login.net/verify" },
        ],
    },
    {
        id: "12", sender: "Grab", avatar: "G", date: "2/10/69", isKnown: true,
        isPhishing: false, isJunk: false, isDeleted: false, unread: false,
        preview: "คนขับกำลังมารับคุณ รถสีขาว Toyota Vios ทะเบียน กข 1234 กรุงเทพ",
        messages: [
            { id: "m1", from: "them", text: "Grab: คนขับกำลังมารับคุณ รถสีขาว Toyota Vios ทะเบียน กข 1234 กรุงเทพ ติดต่อคนขับ: 062-345-6789", time: "2 ต.ค. 19:30" },
        ],
    },
    {
        id: "13", sender: "DTAC", avatar: "D", date: "1/10/69", isKnown: true,
        isPhishing: false, isJunk: false, isDeleted: false, unread: false,
        preview: "DTAC: โปรโมชั่นพิเศษ! ต่ออายุแพ็กเกจวันนี้ รับโบนัส 2GB ฟรี",
        messages: [
            { id: "m1", from: "them", text: "DTAC: โปรโมชั่นพิเศษ! ต่ออายุแพ็กเกจวันนี้ รับโบนัส 2GB ฟรี ทันที สมัครผ่านแอป DTAC หรือโทร *1678", time: "1 ต.ค. 10:00" },
        ],
    },
    // PHISHING 3
    {
        id: "p3", sender: "+66 92-111-9999", avatar: "?", date: "30/09/69", isKnown: false,
        isPhishing: true, isJunk: false, isDeleted: false, unread: true,
        preview: "คุณได้รับรางวัลที่ 1 จากการจับฉลาก iPhone 15 Pro มูลค่า 45,000 บาท!",
        messages: [
            { id: "m1", from: "them", text: "🎉 ยินดีด้วย! คุณได้รับรางวัลที่ 1 iPhone 15 Pro มูลค่า 45,000 บาท จากการจับฉลากพิเศษ! กรุณากรอกข้อมูลเพื่อรับรางวัลที่:", time: "30 ก.ย. 15:00", hasLink: true, linkUrl: "http://prize-claim-th.com/winner" },
        ],
    },
    {
        id: "14", sender: "Lazada", avatar: "L", date: "29/09/69", isKnown: true,
        isPhishing: false, isJunk: false, isDeleted: false, unread: false,
        preview: "พัสดุของคุณออกจากคลังแล้ว คาดว่าจะได้รับภายใน 1-2 วันทำการ",
        messages: [
            { id: "m1", from: "them", text: "Lazada: พัสดุ #TH2410291234 ออกจากคลังแล้ว ติดตามพัสดุได้ที่:", time: "29 ก.ย. 08:00", hasLink: true, linkUrl: "https://www.lazada.co.th/track" },
        ],
    },
    {
        id: "15", sender: "BBL", avatar: "B", date: "28/09/69", isKnown: true,
        isPhishing: false, isJunk: false, isDeleted: false, unread: false,
        preview: "BBL: สรุปยอดบัญชีประจำเดือนกันยายน ยอดรวมรายรับ 45,000.00 บาท",
        messages: [
            { id: "m1", from: "them", text: "BBL: สรุปยอดบัญชีประจำเดือนกันยายน ยอดรวมรายรับ 45,000.00 บาท ยอดรวมรายจ่าย 32,150.75 บาท ดูรายละเอียดในแอป Bualuang mBanking", time: "28 ก.ย. 09:00" },
        ],
    },
    // PHISHING 4
    {
        id: "p4", sender: "SCB-Security", avatar: "S", date: "25/09/69", isKnown: false,
        isPhishing: true, isJunk: false, isDeleted: false, unread: true,
        preview: "SCB แจ้งเตือน: พบธุรกรรมต้องสงสัย 15,000 บาท กรุณายืนยันทันที",
        messages: [
            { id: "m1", from: "them", text: "SCB Security Alert: พบธุรกรรมต้องสงสัย 15,000 บาท จาก IP ต่างประเทศ หากไม่ใช่คุณ กรุณายืนยันทันที: ", time: "25 ก.ย. 13:30", hasLink: true, linkUrl: "http://scb-th-secure.com/cancel-txn" },
        ],
    },
    {
        id: "16", sender: "Kerry Express", avatar: "K", date: "24/09/69", isKnown: true,
        isPhishing: false, isJunk: false, isDeleted: false, unread: false,
        preview: "Kerry: พัสดุของคุณถึงจุดคัดแยกแล้ว จะจัดส่งในวันพรุ่งนี้",
        messages: [
            { id: "m1", from: "them", text: "Kerry Express: พัสดุ #KY6894521TH ถึงจุดคัดแยกกรุงเทพแล้ว กำหนดจัดส่งพรุ่งนี้ 9:00-18:00 น.", time: "24 ก.ย. 16:00" },
        ],
    },
    {
        id: "17", sender: "ทีมงาน", phone: "+66 85-999-1111", avatar: "W", date: "23/09/69", isKnown: true,
        isPhishing: false, isJunk: false, isDeleted: false, unread: false,
        preview: "พรุ่งนี้ประชุม 10 โมงนะครับ อย่าลืม!",
        messages: [
            { id: "m1", from: "them", text: "พรุ่งนี้ประชุม 10 โมงนะครับ อย่าลืม! มีสไลด์ส่งให้ก่อนนะ", time: "23 ก.ย. 17:00" },
            { id: "m2", from: "me", text: "รับทราบครับ จะเตรียมไว้ให้", time: "23 ก.ย. 17:30" },
        ],
    },
    // PHISHING 5
    {
        id: "p5", sender: "+66 63-555-0000", avatar: "?", date: "20/09/69", isKnown: false,
        isPhishing: true, isJunk: false, isDeleted: false, unread: false,
        preview: "กรมสรรพากรแจ้ง: คุณมีภาษีคืน 3,200 บาท กรุณากรอกข้อมูลบัญชีเพื่อรับเงิน",
        messages: [
            { id: "m1", from: "them", text: "กรมสรรพากร: คุณมีเงินภาษีคืนประจำปี 3,200 บาท กรุณากรอกข้อมูลบัญชีธนาคารเพื่อรับเงินคืนได้ที่: ", time: "20 ก.ย. 10:00", hasLink: true, linkUrl: "http://rd-refund-th.com/claim" },
        ],
    },
    {
        id: "18", sender: "Shopee", avatar: "S", date: "18/09/69", isKnown: true,
        isPhishing: false, isJunk: false, isDeleted: false, unread: false,
        preview: "Shopee: คำสั่งซื้อ #2410181234 ได้รับการยืนยันแล้ว",
        messages: [
            { id: "m1", from: "them", text: "Shopee: คำสั่งซื้อ #2410181234 ได้รับการยืนยันแล้ว ติดตามคำสั่งซื้อที่: ", time: "18 ก.ย. 14:00", hasLink: true, linkUrl: "https://shopee.co.th/order" },
        ],
    },
    {
        id: "19", sender: "GovAlert", avatar: "G", date: "15/09/69", isKnown: true,
        isPhishing: false, isJunk: false, isDeleted: false, unread: false,
        preview: "แจ้งเตือนฉุกเฉิน: พายุโซนร้อนคาดว่าจะเข้าใกล้ชายฝั่งในช่วง 48 ชั่วโมงข้างหน้า",
        messages: [
            { id: "m1", from: "them", text: "กรมอุตุนิยมวิทยา: แจ้งเตือนฉุกเฉิน พายุโซนร้อนคาดว่าจะเข้าใกล้ชายฝั่งอ่าวไทยในช่วง 48 ชั่วโมงข้างหน้า กรุณาติดตามข่าวสารอย่างใกล้ชิด", time: "15 ก.ย. 07:00" },
        ],
    },
    // PHISHING 6
    {
        id: "p6", sender: "TrueMove-Reward", avatar: "T", date: "10/09/69", isKnown: false,
        isPhishing: true, isJunk: false, isDeleted: false, unread: false,
        preview: "TrueMove H: คุณสะสมแต้มครบ 5,000 แต้ม! แลกของรางวัลพิเศษได้ทันที",
        messages: [
            { id: "m1", from: "them", text: "TrueMove H: คุณสะสมแต้มครบ 5,000 แต้ม! แลกของรางวัลพิเศษได้ทันทีที่: รีบเลย หมดเขต 24 ชม.!", time: "10 ก.ย. 11:00", hasLink: true, linkUrl: "http://truemove-rewards.net/redeem" },
        ],
    },
    {
        id: "20", sender: "พ่อ", phone: "+66 81-111-2222", avatar: "D", date: "8/09/69", isKnown: true,
        isPhishing: false, isJunk: false, isDeleted: false, unread: false,
        preview: "ลูก พ่ออยู่บ้านนะ ถ้าว่างก็โทรมาคุยบ้าง",
        messages: [
            { id: "m1", from: "them", text: "ลูก พ่ออยู่บ้านนะ ถ้าว่างก็โทรมาคุยบ้าง นานๆ ไม่ได้คุยกัน", time: "8 ก.ย. 20:00" },
            { id: "m2", from: "me", text: "โอเคครับพ่อ เดี๋ยวโทรไปคุยวันหยุดนะครับ", time: "8 ก.ย. 20:30" },
        ],
    },
    // PHISHING 7
    {
        id: "p7", sender: "+66 95-888-7777", avatar: "?", date: "5/09/69", isKnown: false,
        isPhishing: true, isJunk: false, isDeleted: false, unread: false,
        preview: "สวัสดีครับ ผมเป็นเจ้าหน้าที่ DSI มีเรื่องสำคัญต้องแจ้ง กรุณาติดต่อกลับด่วน",
        messages: [
            { id: "m1", from: "them", text: "สวัสดีครับ ผมเป็นเจ้าหน้าที่ DSI มีเรื่องสำคัญเกี่ยวกับบัญชีธนาคารของคุณที่ถูกใช้ในการฟอกเงิน กรุณาโอนเงินไปพักที่บัญชีกลางก่อนเพื่อความปลอดภัย โทร 02-999-8888", time: "5 ก.ย. 14:00" },
        ],
    },
];