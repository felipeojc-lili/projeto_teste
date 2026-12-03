import './Footer.css'

export default function Footer(){
    return(
        <>
        
        <footer className='rodape'>
            <p>&copy;{new Date().getFullYear()} Todos os direitos reservados a NewSignature.</p>
            <p>Contato: 71 988656589 | Email: felipeocj29@gmail.com</p>
        </footer>
        </>
    )
}