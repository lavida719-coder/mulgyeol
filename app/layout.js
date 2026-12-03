import './style.css';

export const metadata = { title: '물결수산 | 바다에서 식탁까지', description: '우리 식탁에 오르는 생선의 맛과 어울리는 조리법을 살펴보는 생선 도감.' };

export default function Layout({ children }) {
  return <html lang="ko"><body>{children}</body></html>;
}
