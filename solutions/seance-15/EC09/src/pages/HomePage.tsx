
type HomePageProps = {
    myList : number[];
}


const HomePage = (props: HomePageProps) => {
    return (
        <>
        <h1>Accueil</h1>
        <p>Tu as {props.myList.length} films dans ta liste</p>
        </>
    )
}

export default HomePage;