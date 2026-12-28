// 단어 목록: 수능 수준의 단어와 예문. 늘리고 싶으면 같은 모양으로 추가하면 됩니다.
// part 는 품사, example 은 예문, translation 은 해석.
// 예문에는 단어를 word 와 똑같은 모양으로 넣어야 시험에서 빈칸이 만들어집니다.
export const words = [
  // 생각과 학문
  {
    word: 'assume', part: '동사', meaning: '가정하다', topic: '생각과 학문',
    example: 'We should not assume that every rumor is true.',
    translation: '모든 소문이 사실이라고 가정해서는 안 된다.',
  },
  {
    word: 'hypothesis', part: '명사', meaning: '가설', topic: '생각과 학문',
    example: 'The scientist designed an experiment to test her hypothesis.',
    translation: '그 과학자는 자신의 가설을 검증하려고 실험을 설계했다.',
  },
  {
    word: 'interpret', part: '동사', meaning: '해석하다', topic: '생각과 학문',
    example: 'People often interpret the same poem in different ways.',
    translation: '사람들은 흔히 같은 시를 서로 다르게 해석한다.',
  },
  {
    word: 'evidence', part: '명사', meaning: '증거', topic: '생각과 학문',
    example: 'There is little evidence that the method actually works.',
    translation: '그 방법이 실제로 효과가 있다는 증거는 거의 없다.',
  },
  {
    word: 'perspective', part: '명사', meaning: '관점', topic: '생각과 학문',
    example: 'Traveling abroad gave him a new perspective on life.',
    translation: '해외여행은 그에게 삶에 대한 새로운 관점을 주었다.',
  },
  {
    word: 'abstract', part: '형용사', meaning: '추상적인', topic: '생각과 학문',
    example: 'Young children find it hard to understand abstract ideas.',
    translation: '어린아이들은 추상적인 생각을 이해하기 어려워한다.',
  },
  {
    word: 'logical', part: '형용사', meaning: '논리적인', topic: '생각과 학문',
    example: 'Her argument was so logical that no one could deny it.',
    translation: '그의 주장은 매우 논리적이어서 아무도 부정할 수 없었다.',
  },
  {
    word: 'distinguish', part: '동사', meaning: '구별하다', topic: '생각과 학문',
    example: 'It is important to distinguish facts from opinions.',
    translation: '사실과 의견을 구별하는 것은 중요하다.',
  },
  {
    word: 'concept', part: '명사', meaning: '개념', topic: '생각과 학문',
    example: 'The teacher explained the concept with a simple example.',
    translation: '선생님은 간단한 예를 들어 그 개념을 설명했다.',
  },
  {
    word: 'analyze', part: '동사', meaning: '분석하다', topic: '생각과 학문',
    example: 'Researchers analyze data to find hidden patterns.',
    translation: '연구자들은 숨은 규칙을 찾기 위해 자료를 분석한다.',
  },

  // 마음과 태도
  {
    word: 'reluctant', part: '형용사', meaning: '꺼리는, 마지못한', topic: '마음과 태도',
    example: 'He was reluctant to speak in front of the class.',
    translation: '그는 반 아이들 앞에서 말하기를 꺼렸다.',
  },
  {
    word: 'confident', part: '형용사', meaning: '자신 있는', topic: '마음과 태도',
    example: 'She felt confident after weeks of practice.',
    translation: '몇 주간 연습한 뒤 그는 자신감을 느꼈다.',
  },
  {
    word: 'anxiety', part: '명사', meaning: '불안', topic: '마음과 태도',
    example: 'Deep breathing can reduce anxiety before an exam.',
    translation: '심호흡은 시험 전의 불안을 줄여 줄 수 있다.',
  },
  {
    word: 'motivation', part: '명사', meaning: '동기, 의욕', topic: '마음과 태도',
    example: 'A clear goal gives students strong motivation to study.',
    translation: '뚜렷한 목표는 학생들에게 공부할 강한 동기를 준다.',
  },
  {
    word: 'sympathy', part: '명사', meaning: '동정심, 공감', topic: '마음과 태도',
    example: 'Everyone expressed sympathy for the family who lost their home.',
    translation: '모두가 집을 잃은 가족에게 동정심을 나타냈다.',
  },
  {
    word: 'persist', part: '동사', meaning: '끈질기게 계속하다', topic: '마음과 태도',
    example: 'If you persist in your efforts, you will see results.',
    translation: '노력을 끈질기게 계속하면 결과를 보게 될 것이다.',
  },
  {
    word: 'regret', part: '동사', meaning: '후회하다', topic: '마음과 태도',
    example: 'You may regret the chances you did not take.',
    translation: '너는 잡지 않은 기회를 후회할지도 모른다.',
  },
  {
    word: 'curious', part: '형용사', meaning: '호기심이 많은', topic: '마음과 태도',
    example: 'Curious students ask questions that others never consider.',
    translation: '호기심이 많은 학생은 다른 사람이 생각지 못한 질문을 한다.',
  },
  {
    word: 'overcome', part: '동사', meaning: '극복하다', topic: '마음과 태도',
    example: 'She worked hard to overcome her fear of water.',
    translation: '그는 물에 대한 두려움을 극복하려고 열심히 노력했다.',
  },
  {
    word: 'patience', part: '명사', meaning: '인내심', topic: '마음과 태도',
    example: 'Learning a musical instrument requires time and patience.',
    translation: '악기를 배우는 데는 시간과 인내심이 필요하다.',
  },

  // 사회와 관계
  {
    word: 'cooperate', part: '동사', meaning: '협력하다', topic: '사회와 관계',
    example: 'The two teams decided to cooperate on the project.',
    translation: '두 팀은 그 프로젝트에서 협력하기로 했다.',
  },
  {
    word: 'conflict', part: '명사', meaning: '갈등', topic: '사회와 관계',
    example: 'Honest conversation can prevent conflict between friends.',
    translation: '솔직한 대화는 친구 사이의 갈등을 막을 수 있다.',
  },
  {
    word: 'diverse', part: '형용사', meaning: '다양한', topic: '사회와 관계',
    example: 'The city is home to people from diverse cultures.',
    translation: '그 도시에는 다양한 문화권의 사람들이 산다.',
  },
  {
    word: 'tradition', part: '명사', meaning: '전통', topic: '사회와 관계',
    example: 'Sharing food on holidays is a long tradition in this village.',
    translation: '명절에 음식을 나누는 것은 이 마을의 오랜 전통이다.',
  },
  {
    word: 'influence', part: '동사', meaning: '영향을 주다', topic: '사회와 관계',
    example: 'Friends can influence the way we think and act.',
    translation: '친구는 우리가 생각하고 행동하는 방식에 영향을 줄 수 있다.',
  },
  {
    word: 'obey', part: '동사', meaning: '(규칙 등을) 따르다', topic: '사회와 관계',
    example: 'Drivers must obey traffic rules at all times.',
    translation: '운전자는 언제나 교통 규칙을 따라야 한다.',
  },
  {
    word: 'contribute', part: '동사', meaning: '기여하다', topic: '사회와 관계',
    example: 'Everyone can contribute to a better community.',
    translation: '누구나 더 나은 공동체를 만드는 데 기여할 수 있다.',
  },
  {
    word: 'prejudice', part: '명사', meaning: '편견', topic: '사회와 관계',
    example: 'Reading widely helps us overcome prejudice against others.',
    translation: '폭넓은 독서는 다른 사람에 대한 편견을 이겨 내게 돕는다.',
  },
  {
    word: 'responsible', part: '형용사', meaning: '책임이 있는', topic: '사회와 관계',
    example: 'Parents are responsible for the safety of their children.',
    translation: '부모는 자녀의 안전에 책임이 있다.',
  },
  {
    word: 'communicate', part: '동사', meaning: '의사소통하다', topic: '사회와 관계',
    example: 'Animals communicate with each other through sound and smell.',
    translation: '동물은 소리와 냄새로 서로 의사소통한다.',
  },

  // 환경과 과학
  {
    word: 'species', part: '명사', meaning: '(생물의) 종', topic: '환경과 과학',
    example: 'This forest is home to many rare species of birds.',
    translation: '이 숲에는 여러 희귀한 종의 새가 산다.',
  },
  {
    word: 'climate', part: '명사', meaning: '기후', topic: '환경과 과학',
    example: 'The warm climate is ideal for growing oranges.',
    translation: '따뜻한 기후는 오렌지를 기르기에 이상적이다.',
  },
  {
    word: 'pollution', part: '명사', meaning: '오염', topic: '환경과 과학',
    example: 'Air pollution is a serious problem in large cities.',
    translation: '대기 오염은 대도시의 심각한 문제다.',
  },
  {
    word: 'preserve', part: '동사', meaning: '보존하다', topic: '환경과 과학',
    example: 'We must preserve old forests for future generations.',
    translation: '우리는 미래 세대를 위해 오래된 숲을 보존해야 한다.',
  },
  {
    word: 'endangered', part: '형용사', meaning: '멸종 위기에 처한', topic: '환경과 과학',
    example: 'The center protects endangered animals such as sea turtles.',
    translation: '그 센터는 바다거북처럼 멸종 위기에 처한 동물을 보호한다.',
  },
  {
    word: 'absorb', part: '동사', meaning: '흡수하다', topic: '환경과 과학',
    example: 'Plants absorb water through their roots.',
    translation: '식물은 뿌리로 물을 흡수한다.',
  },
  {
    word: 'evolve', part: '동사', meaning: '진화하다, 발달하다', topic: '환경과 과학',
    example: 'Living things evolve slowly over millions of years.',
    translation: '생물은 수백만 년에 걸쳐 천천히 진화한다.',
  },
  {
    word: 'resource', part: '명사', meaning: '자원', topic: '환경과 과학',
    example: 'Clean water is a precious resource in dry regions.',
    translation: '건조한 지역에서 깨끗한 물은 귀중한 자원이다.',
  },
  {
    word: 'renewable', part: '형용사', meaning: '재생 가능한', topic: '환경과 과학',
    example: 'Wind and sunlight are renewable sources of energy.',
    translation: '바람과 햇빛은 재생 가능한 에너지원이다.',
  },
  {
    word: 'threaten', part: '동사', meaning: '위협하다', topic: '환경과 과학',
    example: 'Rising sea levels threaten many small islands.',
    translation: '해수면 상승은 많은 작은 섬을 위협한다.',
  },

  // 경제와 일
  {
    word: 'invest', part: '동사', meaning: '투자하다', topic: '경제와 일',
    example: 'The company plans to invest more money in education.',
    translation: '그 회사는 교육에 더 많은 돈을 투자할 계획이다.',
  },
  {
    word: 'efficient', part: '형용사', meaning: '효율적인', topic: '경제와 일',
    example: 'The new engine is more efficient than the old one.',
    translation: '새 엔진은 예전 것보다 더 효율적이다.',
  },
  {
    word: 'demand', part: '명사', meaning: '수요', topic: '경제와 일',
    example: 'The demand for electric cars is growing quickly.',
    translation: '전기차에 대한 수요가 빠르게 늘고 있다.',
  },
  {
    word: 'consume', part: '동사', meaning: '소비하다', topic: '경제와 일',
    example: 'Large buildings consume a great amount of electricity.',
    translation: '큰 건물은 많은 양의 전기를 소비한다.',
  },
  {
    word: 'profit', part: '명사', meaning: '이익', topic: '경제와 일',
    example: 'The small shop made a profit in its first year.',
    translation: '그 작은 가게는 첫해에 이익을 냈다.',
  },
  {
    word: 'negotiate', part: '동사', meaning: '협상하다', topic: '경제와 일',
    example: 'Workers met with the manager to negotiate their pay.',
    translation: '직원들은 임금을 협상하려고 관리자를 만났다.',
  },
  {
    word: 'abundant', part: '형용사', meaning: '풍부한', topic: '경제와 일',
    example: 'The region is known for its abundant rainfall.',
    translation: '그 지역은 풍부한 강우량으로 알려져 있다.',
  },
  {
    word: 'purchase', part: '동사', meaning: '구매하다', topic: '경제와 일',
    example: 'You can purchase tickets online before the show.',
    translation: '공연 전에 온라인으로 표를 구매할 수 있다.',
  },
  {
    word: 'expense', part: '명사', meaning: '비용', topic: '경제와 일',
    example: 'Traveling by train is worth the expense.',
    translation: '기차 여행은 비용을 들일 가치가 있다.',
  },
  {
    word: 'temporary', part: '형용사', meaning: '일시적인', topic: '경제와 일',
    example: 'The pain is only temporary, so do not worry.',
    translation: '통증은 일시적일 뿐이니 걱정하지 마라.',
  },

  // 변화와 성장
  {
    word: 'adapt', part: '동사', meaning: '적응하다', topic: '변화와 성장',
    example: 'It takes time to adapt to a new school.',
    translation: '새 학교에 적응하는 데는 시간이 걸린다.',
  },
  {
    word: 'gradual', part: '형용사', meaning: '점진적인', topic: '변화와 성장',
    example: 'Doctors noticed a gradual improvement in his health.',
    translation: '의사들은 그의 건강이 점진적으로 나아지는 것을 알아차렸다.',
  },
  {
    word: 'enhance', part: '동사', meaning: '향상시키다', topic: '변화와 성장',
    example: 'Regular exercise can enhance your memory.',
    translation: '규칙적인 운동은 기억력을 향상시킬 수 있다.',
  },
  {
    word: 'transform', part: '동사', meaning: '완전히 바꾸다', topic: '변화와 성장',
    example: 'Technology can transform the way people work.',
    translation: '기술은 사람들이 일하는 방식을 완전히 바꿀 수 있다.',
  },
  {
    word: 'obstacle', part: '명사', meaning: '장애물', topic: '변화와 성장',
    example: 'Lack of sleep is an obstacle to good learning.',
    translation: '수면 부족은 좋은 학습의 장애물이다.',
  },
  {
    word: 'potential', part: '명사', meaning: '잠재력', topic: '변화와 성장',
    example: 'Good teachers see the potential in every student.',
    translation: '좋은 교사는 모든 학생에게서 잠재력을 본다.',
  },
  {
    word: 'achieve', part: '동사', meaning: '성취하다', topic: '변화와 성장',
    example: 'Small steps help you achieve big goals.',
    translation: '작은 걸음이 큰 목표를 성취하도록 돕는다.',
  },
  {
    word: 'inevitable', part: '형용사', meaning: '피할 수 없는', topic: '변화와 성장',
    example: 'Change is inevitable, so we should prepare for it.',
    translation: '변화는 피할 수 없으므로 우리는 대비해야 한다.',
  },
  {
    word: 'opportunity', part: '명사', meaning: '기회', topic: '변화와 성장',
    example: 'The internship was a great opportunity to learn.',
    translation: '그 인턴십은 배울 수 있는 좋은 기회였다.',
  },
  {
    word: 'decline', part: '동사', meaning: '감소하다', topic: '변화와 성장',
    example: 'Sales usually decline after the holiday season.',
    translation: '판매량은 보통 연휴 기간이 지나면 감소한다.',
  },
]
