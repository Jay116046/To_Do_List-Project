export default function Protected({children}) {
    if(!localStorage.getItem('login')){
        // return <Navbar />
        return
    }
    return children;
}