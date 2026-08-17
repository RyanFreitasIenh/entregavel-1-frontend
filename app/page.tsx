import Button from '@/components/button';
import Link from 'next/link';
import Input from '@/components/input';

export default function Home() {
  return (
    <div>
      <h1>Welcome to the Home Page</h1>
      <Button color="gray">Click Me</Button>
      <Input placeholder="AAAAAA" />
    </div>
  );
}