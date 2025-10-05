'use client';

import {
  Button,
  Card,
  Input,
  Badge,
  Header,
  Navbar,
  Hero,
  Footer,
  Carousel,
} from '@/components';

export default function Home() {
  const navItems = [
    { label: '홈', href: '#' },
    { label: '컴포넌트', href: '#components' },
    {
      label: '문서',
      href: '#',
      subItems: [
        { label: '시작하기', href: '#getting-started' },
        { label: 'API 문서', href: '#api' },
      ],
    },
  ];

  const footerSections = [
    {
      title: '제품',
      links: [
        { label: '기능', href: '#' },
        { label: '가격', href: '#' },
        { label: '문서', href: '#' },
      ],
    },
    {
      title: '회사',
      links: [
        { label: '소개', href: '#' },
        { label: '블로그', href: '#' },
        { label: '채용', href: '#' },
      ],
    },
    {
      title: '지원',
      links: [
        { label: '도움말', href: '#' },
        { label: '문의', href: '#' },
        { label: 'FAQ', href: '#' },
      ],
    },
  ];

  const carouselItems = [
    {
      id: 1,
      content: (
        <div className="h-64 flex items-center justify-center bg-gradient-purple-blue rounded-xl">
          <h3 className="text-3xl font-bold text-white">슬라이드 1</h3>
        </div>
      ),
    },
    {
      id: 2,
      content: (
        <div className="h-64 flex items-center justify-center bg-gradient-warm-flame rounded-xl">
          <h3 className="text-3xl font-bold text-white">슬라이드 2</h3>
        </div>
      ),
    },
    {
      id: 3,
      content: (
        <div className="h-64 flex items-center justify-center bg-gradient-night-fade rounded-xl">
          <h3 className="text-3xl font-bold text-white">슬라이드 3</h3>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <Navbar
        items={navItems}
        ctaButton={{ label: '시작하기', onClick: () => console.log('시작하기') }}
      />

      {/* Hero Section */}
      <Hero
        title="현대적인 디자인 시스템"
        subtitle="새로운 출시"
        description="Next.js와 Tailwind CSS로 구축된 재사용 가능한 컴포넌트 라이브러리입니다. 빠르고 아름다운 웹 애플리케이션을 만들어보세요."
        primaryButton={{ label: '시작하기', onClick: () => console.log('시작하기') }}
        secondaryButton={{ label: '문서 보기', onClick: () => console.log('문서 보기') }}
        backgroundGradient="purpleBlue"
      />

      {/* Components Section */}
      <section id="components" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-primary-text mb-12 text-center">
          컴포넌트 예시
        </h2>

        <div className="space-y-16">
          {/* Buttons */}
          <div>
            <h3 className="text-xl font-semibold text-primary-text mb-6">버튼</h3>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary">Primary Button</Button>
              <Button variant="secondary">Secondary Button</Button>
              <Button variant="ghost">Ghost Button</Button>
              <Button variant="primary" size="sm">
                Small
              </Button>
              <Button variant="primary" size="lg">
                Large
              </Button>
            </div>
          </div>

          {/* Badges */}
          <div>
            <h3 className="text-xl font-semibold text-primary-text mb-6">배지</h3>
            <div className="flex flex-wrap gap-3">
              <Badge variant="default">Default</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="error">Error</Badge>
              <Badge variant="info">Info</Badge>
            </div>
          </div>

          {/* Inputs */}
          <div>
            <h3 className="text-xl font-semibold text-primary-text mb-6">입력 필드</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
              <Input label="이름" placeholder="이름을 입력하세요" />
              <Input
                label="이메일"
                type="email"
                placeholder="email@example.com"
                helperText="유효한 이메일 주소를 입력하세요"
              />
              <Input
                label="비밀번호"
                type="password"
                error="비밀번호가 일치하지 않습니다"
              />
            </div>
          </div>

          {/* Cards */}
          <div>
            <h3 className="text-xl font-semibold text-primary-text mb-6">카드</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card hover>
                <h4 className="text-lg font-semibold text-primary-text mb-2">
                  기본 카드
                </h4>
                <p className="text-sm text-primary-textSecondary">
                  카드 컴포넌트의 기본 예시입니다.
                </p>
              </Card>
              <Card hover padding="lg">
                <h4 className="text-lg font-semibold text-primary-text mb-2">
                  큰 패딩
                </h4>
                <p className="text-sm text-primary-textSecondary">
                  패딩이 큰 카드입니다.
                </p>
              </Card>
              <Card hover padding="sm">
                <h4 className="text-lg font-semibold text-primary-text mb-2">
                  작은 패딩
                </h4>
                <p className="text-sm text-primary-textSecondary">
                  패딩이 작은 카드입니다.
                </p>
              </Card>
            </div>
          </div>

          {/* Carousel */}
          <div>
            <h3 className="text-xl font-semibold text-primary-text mb-6">캐러셀</h3>
            <Carousel items={carouselItems} autoPlay interval={3000} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer
        sections={footerSections}
        copyright="© 2025 디자인 시스템. All rights reserved."
        bottomLinks={[
          { label: '개인정보처리방침', href: '#' },
          { label: '이용약관', href: '#' },
        ]}
      />
    </div>
  );
}
