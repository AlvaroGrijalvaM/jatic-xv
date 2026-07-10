function NavigationBar(){
    return(
        <header id="header">
            <div class="container d-flex justify-content-between align-items-center">
                <div id="logo">
                    <a href="/" class="scrollto">
                        <img src="img/logo.png" alt="Logo" />
                    </a>
                </div>

                <nav class="navbar navbar-expand-lg navbar-dark">
                    <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarJATIC"
                        aria-controls="navbarJATIC" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>

                    <div class="collapse navbar-collapse" id="navbarJATIC">
                        <ul class="navbar-nav ml-auto">
                            <li class="nav-item"><a class="nav-link" style={{color: '#fff'}} href="/">Inicio</a></li>
                            <li class="nav-item"><a class="nav-link" href="/">Invitados</a></li>
                            <li class="nav-item"><a class="nav-link" href="/">Programa</a></li>
                            <li class="nav-item"><a class="nav-link" href="/">Lugar</a></li>
                            <li class="nav-item"><a class="nav-link" href="/">Galería</a></li>
                            <li class="nav-item"><a class="nav-link" href="/">Patrocinadores</a></li>
                            <li class="nav-item"><a class="nav-link" href="/">Acerca de JATIC</a></li>
                            <li class="nav-item"><a class="nav-link" href="/registro">Registro</a></li>
                        </ul>
                    </div>
                </nav>
            </div>
        </header>
    );
}

export default NavigationBar;