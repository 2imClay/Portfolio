# Tối ưu hóa hiệu năng ứng dụng React

Khi ứng dụng React của bạn lớn lên, việc duy trì tốc độ và hiệu năng là một bài toán quan trọng. Bài viết này sẽ tóm tắt một số kỹ thuật tối ưu hóa bạn cần biết.

## 1. Sử dụng React.memo
Tránh việc re-render các component con không cần thiết khi props không thay đổi.

```jsx
import { memo } from 'react';

const MyComponent = memo(function MyComponent(props) {
  /* render logic */
});
```

## 2. useMemo và useCallback
- **useMemo**: Lưu cache cho các giá trị tính toán nặng.
- **useCallback**: Lưu cache cho hàm để không tạo ra instance mới ở mỗi lần render.

## 3. Code Splitting và Lazy Loading
Sử dụng `React.lazy()` kết hợp `Suspense` để chỉ tải các component khi người dùng thực sự cần đến.

```jsx
import { lazy, Suspense } from 'react';

const HeavyChart = lazy(() => import('./HeavyChart'));

function Dashboard() {
  return (
    <Suspense fallback={<p>Loading chart...</p>}>
      <HeavyChart />
    </Suspense>
  );
}
```

Tối ưu hóa là một quá trình liên tục, đừng làm phức tạp hoá vấn đề nếu ứng dụng chưa có vấn đề về hiệu năng (Premature Optimization).
