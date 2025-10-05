'use client';

import {
  FadeIn,
  SlideIn,
  ScaleIn,
  Bounce,
  Spin,
  Pulse,
  Shimmer,
  Skeleton,
  Hover,
  Stagger,
  Card,
  Badge,
  Button,
} from '@/components';

export default function AnimationsPage() {
  return (
    <div className="min-h-screen bg-primary-background py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-primary-text mb-4">
            애니메이션 컴포넌트
          </h1>
          <p className="text-lg text-primary-textSecondary">
            다양한 애니메이션 효과를 확인해보세요
          </p>
        </div>

        {/* FadeIn */}
        <section>
          <h2 className="text-2xl font-semibold text-primary-text mb-6">
            Fade In
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FadeIn>
              <Card>
                <h3 className="text-lg font-medium text-primary-text mb-2">
                  위에서 Fade In
                </h3>
                <p className="text-sm text-primary-textSecondary">
                  스크롤하면 나타납니다 (direction: up)
                </p>
              </Card>
            </FadeIn>
            <FadeIn delay={200} direction="left">
              <Card>
                <h3 className="text-lg font-medium text-primary-text mb-2">
                  왼쪽에서 Fade In
                </h3>
                <p className="text-sm text-primary-textSecondary">
                  200ms 지연 (direction: left)
                </p>
              </Card>
            </FadeIn>
            <FadeIn delay={400} direction="right">
              <Card>
                <h3 className="text-lg font-medium text-primary-text mb-2">
                  오른쪽에서 Fade In
                </h3>
                <p className="text-sm text-primary-textSecondary">
                  400ms 지연 (direction: right)
                </p>
              </Card>
            </FadeIn>
          </div>
        </section>

        {/* SlideIn */}
        <section>
          <h2 className="text-2xl font-semibold text-primary-text mb-6">
            Slide In
          </h2>
          <div className="space-y-4">
            <SlideIn direction="left">
              <Card>
                <h3 className="text-lg font-medium text-primary-text mb-2">
                  왼쪽에서 슬라이드
                </h3>
                <p className="text-sm text-primary-textSecondary">
                  전체 너비 슬라이드 효과
                </p>
              </Card>
            </SlideIn>
            <SlideIn direction="right" delay={200}>
              <Card>
                <h3 className="text-lg font-medium text-primary-text mb-2">
                  오른쪽에서 슬라이드
                </h3>
                <p className="text-sm text-primary-textSecondary">
                  200ms 지연 효과
                </p>
              </Card>
            </SlideIn>
          </div>
        </section>

        {/* ScaleIn */}
        <section>
          <h2 className="text-2xl font-semibold text-primary-text mb-6">
            Scale In
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ScaleIn>
              <Card>
                <h3 className="text-lg font-medium text-primary-text mb-2">
                  확대 애니메이션
                </h3>
                <p className="text-sm text-primary-textSecondary">
                  작은 크기에서 확대됩니다
                </p>
              </Card>
            </ScaleIn>
            <ScaleIn delay={200} initialScale={0.5}>
              <Card>
                <h3 className="text-lg font-medium text-primary-text mb-2">
                  더 작게 시작
                </h3>
                <p className="text-sm text-primary-textSecondary">
                  initialScale: 0.5
                </p>
              </Card>
            </ScaleIn>
          </div>
        </section>

        {/* Stagger */}
        <section>
          <h2 className="text-2xl font-semibold text-primary-text mb-6">
            Stagger (순차 등장)
          </h2>
          <Stagger delay={150}>
            {[1, 2, 3, 4].map((num) => (
              <Card key={num} className="mb-4">
                <h3 className="text-lg font-medium text-primary-text">
                  항목 {num}
                </h3>
                <p className="text-sm text-primary-textSecondary">
                  순차적으로 나타나는 효과 (150ms 간격)
                </p>
              </Card>
            ))}
          </Stagger>
        </section>

        {/* Hover Effects */}
        <section>
          <h2 className="text-2xl font-semibold text-primary-text mb-6">
            Hover 효과
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <Hover effect="scale">
              <Card className="text-center">
                <p className="text-sm font-medium text-primary-text">Scale</p>
              </Card>
            </Hover>
            <Hover effect="lift">
              <Card className="text-center">
                <p className="text-sm font-medium text-primary-text">Lift</p>
              </Card>
            </Hover>
            <Hover effect="glow">
              <Card className="text-center">
                <p className="text-sm font-medium text-primary-text">Glow</p>
              </Card>
            </Hover>
            <Hover effect="rotate">
              <Card className="text-center">
                <p className="text-sm font-medium text-primary-text">Rotate</p>
              </Card>
            </Hover>
            <Hover effect="brightness">
              <Card className="text-center">
                <p className="text-sm font-medium text-primary-text">
                  Brightness
                </p>
              </Card>
            </Hover>
          </div>
        </section>

        {/* Loading Animations */}
        <section>
          <h2 className="text-2xl font-semibold text-primary-text mb-6">
            로딩 애니메이션
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <h3 className="text-lg font-medium text-primary-text mb-4">
                Spin
              </h3>
              <div className="flex justify-center space-x-4">
                <Spin speed="slow">
                  <div className="w-8 h-8 border-2 border-primary-accent border-t-transparent rounded-full" />
                </Spin>
                <Spin speed="normal">
                  <div className="w-8 h-8 border-2 border-primary-accent border-t-transparent rounded-full" />
                </Spin>
                <Spin speed="fast">
                  <div className="w-8 h-8 border-2 border-primary-accent border-t-transparent rounded-full" />
                </Spin>
              </div>
            </Card>
            <Card>
              <h3 className="text-lg font-medium text-primary-text mb-4">
                Pulse
              </h3>
              <div className="flex justify-center space-x-4">
                <Pulse speed="slow">
                  <Badge variant="info">Slow</Badge>
                </Pulse>
                <Pulse speed="normal">
                  <Badge variant="success">Normal</Badge>
                </Pulse>
                <Pulse speed="fast">
                  <Badge variant="warning">Fast</Badge>
                </Pulse>
              </div>
            </Card>
            <Card>
              <h3 className="text-lg font-medium text-primary-text mb-4">
                Bounce
              </h3>
              <div className="flex justify-center">
                <Bounce infinite>
                  <Button variant="primary">Bouncing Button</Button>
                </Bounce>
              </div>
            </Card>
          </div>
        </section>

        {/* Skeleton Loading */}
        <section>
          <h2 className="text-2xl font-semibold text-primary-text mb-6">
            Skeleton & Shimmer
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <h3 className="text-lg font-medium text-primary-text mb-4">
                Skeleton
              </h3>
              <div className="space-y-3">
                <Skeleton variant="text" width="60%" />
                <Skeleton variant="text" width="80%" />
                <Skeleton variant="text" width="40%" />
                <div className="flex items-center space-x-4 mt-4">
                  <Skeleton variant="circular" width="48px" height="48px" />
                  <div className="flex-1 space-y-2">
                    <Skeleton variant="text" width="70%" />
                    <Skeleton variant="text" width="50%" />
                  </div>
                </div>
                <Skeleton variant="rectangular" height="120px" className="mt-4" />
              </div>
            </Card>
            <Card>
              <h3 className="text-lg font-medium text-primary-text mb-4">
                Shimmer
              </h3>
              <div className="space-y-3">
                <Shimmer height="16px" width="60%" />
                <Shimmer height="16px" width="80%" />
                <Shimmer height="16px" width="40%" />
                <Shimmer height="120px" className="mt-4" />
              </div>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
