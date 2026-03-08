// 模拟后端 API 返回数据
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

export const useApi = () => {
  // 模拟 API 请求
  const fetchData = async (endpoint) => {
    // 模拟网络延迟
    await delay(300)

    // 根据 endpoint 返回对应数据
    switch (endpoint) {
      case '/api/home':
        return {
          heroTitle: '专业服装制造专家',
          heroSubtitle: '为全球客户提供高品质定制服装服务',
          heroCtaProducts: '查看产品',
          heroCtaContact: '联系我们',
          advantagesTitle: '我们的优势',
          advantages: [
            { title: '品质认证', desc: 'ISO 9001 认证工厂，严格质量管控', icon: 'fa-certificate' },
            { title: '产能强大', desc: '月产能 50 万件，准时交付', icon: 'fa-users' },
            { title: '物流便捷', desc: '邻近港口，高效出口配送', icon: 'fa-truck' },
            { title: '全球服务', desc: '出口 30+ 国家，跨境无忧', icon: 'fa-globe-asia' }
          ],
          productsTitle: '热门产品',
          products: [
            { title: '工厂工作服', desc: '耐磨透气，适合生产车间', image: '/images/emp_img/(26).jpg', industry: '制造业' },
            { title: '企业制服', desc: '专业定制，提升企业形象', image: '/images/emp_img/(30).jpg', industry: '服务业' },
            { title: '出口服装', desc: '符合国际标准，畅销海外', image: '/images/factory_img/工厂 (2).jpg', industry: '跨境电商' }
          ],
          partnersTitle: '合作伙伴'
        }

      case '/api/about':
        return {
          title: '关于我们',
          intro: '我们是一家专业从事服装设计、生产和出口的企业，虽然成立时间不长，但拥有多年行业经验。',
          sections: [
            { title: '公司概况', text: '成立于 2024 年，专注于为全球客户提供优质的服装定制服务。公司拥有占地 5000 平方米的现代化生产车间，配备先进的生产设备和专业的技术团队。' },
            { title: '生产能力', text: '我们拥有完整的生产流水线，包括裁剪、缝制、整烫、包装等环节。月产能达到 50 万件，能够满足客户的大批量订单需求。' },
            { title: '发展理念', text: '我们始终坚持质量第一、客户至上的经营理念，不断发展壮大，为客户提供优质的产品和服务。' }
          ]
        }

      case '/api/contact':
        return {
          title: '联系我们',
          intro: '欢迎各界朋友洽谈合作，我们将竭诚为您提供服务。',
          contactTitle: '联系方式',
          address: '德宏傣族景颇族自治州瑞丽市环山工业园进出口加工基地银翔产业园G栋1号楼',
          phone: '+95 9 12345678',
          email: 'info@example.com',
          contactNote: '工作时间：周一至周五 9:00-18:00',
          formTitle: '在线留言',
          formIntro: '请留下您的联系方式和需求，我们会尽快与您联系。',
          formTip1: '请确保填写正确的联系方式',
          formTip2: '我们将在 24 小时内回复您'
        }

      case '/api/events':
        return {
          title: '公司活动',
          intro: '定期举办各类员工活动，丰富企业文化生活。',
          events: [
            {
              id: 1,
              name: '泼水节',
              date: '2025年4月',
              cover: '/images/event_img/psj/psj (1).jpg',
              photos: Array.from({ length: 10 }, (_, i) => ({
                id: i + 1,
                url: `/images/event_img/psj/psj (${i + 1}).jpg`,
                thumbnailUrl: `/images/event_img/psj/psj (${i + 1}).jpg`
              }))
            },
            {
              id: 2,
              name: '泼水节',
              date: '2025年4月',
              cover: '/images/event_img/psj/psj (1).jpg',
              photos: Array.from({ length: 10 }, (_, i) => ({
                id: i + 1,
                url: `/images/event_img/psj/psj (${i + 1}).jpg`,
                thumbnailUrl: `/images/event_img/psj/psj (${i + 1}).jpg`
              }))
            },{
              id: 3,
              name: '泼水节',
              date: '2025年4月',
              cover: '/images/event_img/psj/psj (1).jpg',
              photos: Array.from({ length: 10 }, (_, i) => ({
                id: i + 1,
                url: `/images/event_img/psj/psj (${i + 1}).jpg`,
                thumbnailUrl: `/images/event_img/psj/psj (${i + 1}).jpg`
              }))
            }
          ]
        }

      case '/api/videos':
        return {
          title: '宣传视频',
          intro: '了解我们的生产环境和企业文化。',
          badge: '视频展示',
          cards: [
            { title: '公司宣传片', text: '展示公司的发展历程、企业文化、产品特点等', type: 'video', src: '/videos/factory.mp4' },
            { title: '生产车间', text: '展示生产车间的工作环境、生产流程及员工工作状态', type: 'video', src: '/videos/workshop.mp4' },
            { title: '宿舍环境', text: '展示员工宿舍的整体环境、房间布局及配套生活设施',  type: 'video', src: '/videos/dorm.mp4' },
            { title: '园区商店', text: '满足员工日常生活需求', type: 'video', src: '/videos/shoppe.mp4' }
          ]
        }

      case '/api/staff':
        return {
          title: '员工风采',
          photos: Array.from({ length: 40 }, (_, i) => ({
            id: i + 1,
            title: `员工 (${i + 1})`,
            url: `/images/emp_img/(${i + 1}).jpg`,
            thumbnailUrl: `/images/emp_img/(${i + 1}).jpg`,
            width: 800,
            height: 600,
            aspectRatio: 4 / 3
          }))
        }

      case '/api/dorm':
        return {
          title: '员工宿舍',
          intro: '为员工提供舒适、安全的住宿环境。',
          badge: '宿舍展示',
          cards: [
            { title: '园区宿舍', text: '2人间，配备空调、热水器等设施',image: '/images/dorm_img/5.jpg' },
            { title: '宿舍内部环境', text: '独立卫生间，工作台，小冰箱等设施',image: '/images/dorm_img/2.jpg' },
            { title: '宿舍独立小冰箱', text: '每个宿舍标配小冰箱，满足员工日常生活需求',image: '/images/dorm_img/3.jpg' }
          ]
        }

      case '/api/products':
        return {
          title: '产品中心',
          intro: '我们提供多种服装产品，满足不同行业和客户需求',
          categories: [
            { id: 'all', name: '全部' },
            { id: 'workwear', name: '工作服' },
            { id: 'uniform', name: '制服定制' },
            { id: 'export', name: '出口服装' }
          ],
          products: [
            { id: 1, name: '标准工厂工作服', desc: '耐磨透气面料，适合生产车间一线员工。', industry: '制造业', category: 'workwear' },
            { id: 2, name: '高可视反光工作服', desc: '加入反光条设计，提升夜间及户外作业安全性。', industry: '建筑/物流', category: 'workwear' },
            { id: 3, name: '企业前台制服', desc: '简洁大方的西装套装，提升企业接待形象。', industry: '服务业/企业前台', category: 'uniform' },
            { id: 4, name: '酒店服务制服', desc: '根据品牌色定制，兼顾舒适与专业度。', industry: '酒店/餐饮', category: 'uniform' },
            { id: 5, name: '外贸休闲衬衫', desc: '符合出口标准，多种花型与尺码可选。', industry: '跨境电商/外贸', category: 'export' },
            { id: 6, name: '功能性运动上衣', desc: '吸湿排汗面料，适合运动及户外品牌订单。', industry: '运动品牌/外贸', category: 'export' }
          ]
        }

      default:
        return null
    }
  }

  return {
    fetchData
  }
}
