import PersonalDataForm from '@/components/personalDataForm';
import PostCard from '@/components/postCard';
import Link from 'next/link';

export default function Page() {
    return (
        <div style={{display: "flex", flexDirection: "column", gap: "60px", justifyContent: "center", alignItems: "center", marginTop: "40px", marginBottom: "40px"}}>
            <PostCard />
            <PersonalDataForm />
            <Link href="/" style={{color: "white"}}>VOLTAR</Link>
        </div>
    );
}