export default function Modal({
    title,
    children,
    close
}) {

    return (

        <div className="app-overlay">

            <div className="app-modal">


                <button
                    className="app-modal-close"
                    onClick={close}
                >
                    X
                </button>


                <h2>
                    {title}
                </h2>


                {children}


            </div>

        </div>

    );

}