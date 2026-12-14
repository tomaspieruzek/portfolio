import { ArrowUp } from 'lucide-react'
import { content } from '../data/content'
export default function Footer(){return <footer className="section-wrap footer"><span>© {new Date().getFullYear()} {content.name}</span><a href="#home">Back to top <ArrowUp size={16}/></a></footer>}
