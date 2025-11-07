// Process definitions
        const processes = {
            'transgressao-comercial': {
                title: 'Transgressão Comercial',
                description: 'Sistema de monitoramento e análise de irregularidades nas operações comerciais',
                content: `
                        <h2 class="text-3xl font-bold text-gray-800 mb-6">Transgressão Comercial</h2>
                    
                        <div class="bg-blue-50 border-l-4 border-blue-500 p-6 mb-8">
                            <h3 class="text-xl font-bold text-blue-800 mb-2">O que é?</h3>
                            <p class="text-blue-700">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.</p>
                        </div>

                        <div class="grid md:grid-cols-2 gap-8 mb-8">
                            <div class="bg-white rounded-lg p-6 shadow-lg">
                                <h4 class="text-lg font-bold text-gray-800 mb-4">Como Funciona</h4>
                                <ul class="space-y-2 text-gray-600">
                                    <li>• Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
                                    <li>• Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</li>
                                    <li>• Ut enim ad minim veniam, quis nostrud exercitation ullamco.</li>
                                    <li>• Duis aute irure dolor in reprehenderit in voluptate velit.</li>
                                    <li>• Excepteur sint occaecat cupidatat non proident.</li>
                                </ul>
                            </div>
                        
                            <div class="bg-white rounded-lg p-6 shadow-lg">
                                <h4 class="text-lg font-bold text-gray-800 mb-4">Principais Indicadores</h4>
                                <ul class="space-y-2 text-gray-600">
                                    <li>• Lorem ipsum dolor sit amet.</li>
                                    <li>• Sed do eiusmod tempor.</li>
                                    <li>• Incididunt ut labore et dolore.</li>
                                    <li>• Magna aliqua ut enim ad minim.</li>
                                    <li>• Relevância e frequência de ocorrências.</li>
                                </ul>
                            </div>
                        </div>

                        <div class="bg-gray-50 rounded-lg p-6">
                            <h4 class="text-lg font-bold text-gray-800 mb-4">Importância Estratégica</h4>
                            <p class="text-gray-600 leading-relaxed">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                            </p>
                        </div>
                    `
            },
            'ise': {
                title: 'ISE - Índice de Satisfação do Empregado',
                description: 'Métrica de clima organizacional e engajamento',
                content: `
                        <h2 class="text-3xl font-bold text-gray-800 mb-6">ISE - Índice de Satisfação do Empregado</h2>
                    
                        <div class="bg-purple-50 border-l-4 border-purple-500 p-6 mb-8">
                            <h3 class="text-xl font-bold text-purple-800 mb-2">O que é?</h3>
                            <p class="text-purple-700">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.</p>
                        </div>

                        <div class="grid md:grid-cols-2 gap-8 mb-8">
                            <div class="bg-white rounded-lg p-6 shadow-lg">
                                <h4 class="text-lg font-bold text-gray-800 mb-4">Como Funciona</h4>
                                <ul class="space-y-2 text-gray-600">
                                    <li>• Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
                                    <li>• Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</li>
                                    <li>• Ut enim ad minim veniam, quis nostrud exercitation ullamco.</li>
                                    <li>• Duis aute irure dolor in reprehenderit in voluptate velit.</li>
                                    <li>• Excepteur sint occaecat cupidatat non proident.</li>
                                </ul>
                            </div>
                        
                            <div class="bg-white rounded-lg p-6 shadow-lg">
                                <h4 class="text-lg font-bold text-gray-800 mb-4">Dimensões Avaliadas</h4>
                                <ul class="space-y-2 text-gray-600">
                                    <li>• Lorem ipsum dolor sit amet.</li>
                                    <li>• Sed do eiusmod tempor.</li>
                                    <li>• Desenvolvimento e reconhecimento.</li>
                                    <li>• Ambiente e equilíbrio vida-trabalho.</li>
                                    <li>• Engajamento e bem-estar geral.</li>
                                </ul>
                            </div>
                        </div>

                        <div class="bg-gray-50 rounded-lg p-6">
                            <h4 class="text-lg font-bold text-gray-800 mb-4">Importância Estratégica</h4>
                            <p class="text-gray-600 leading-relaxed">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                            </p>
                        </div>
                    `
            }
        };

    // Application state
    let currentPage = 'inicial';

        // Initialize application
        function init() {
            // Hide aguardando screen after 2 seconds
            setTimeout(() => {
                document.getElementById('aguardando').style.display = 'none';
                showPage('inicial');
            }, 2000);
        }

        function esconderGridMostrarSelecao(tipo) {
            const selecao = document.getElementById('selecao-processos');
            const grid= document.getElementById('processos-grid');

            if (!selecao || !grid) {
                console.warn('Elemento não encontrado:', !selecao ? '#selecao-processos' : '#processos-grid');
                return;
            }

            // 1) esconder seleção de botões
            selecao.classList.add('hidden');

            // 2) mostrar grid
            grid.classList.remove('hidden');

            // 3) filtrar cards
            const cards = grid.querySelectorAll('.card-processo');
            cards.forEach(card => {
                if (card.dataset.tipo === tipo) {
                card.classList.remove('hidden');
                } else {
                card.classList.add('hidden');
                }
            });
        }
        function resetParaSelecao() {
            ultimoTipoSelecionado = null;

            const selecao = document.getElementById('selecao-processos');
            const grid     = document.getElementById('processos-grid');

            // mostra seleção, esconde grid
            selecao.classList.remove('hidden');
            grid.classList.add('hidden');

            // limpa filtro: mostra todos os cards
            grid.querySelectorAll('.card-processo').forEach(card => {
                card.classList.remove('hidden');
            });
        }
        // Show specific page
        function showPage(page) {
            // Hide all pages
            document.querySelectorAll('.pagina').forEach(p => p.classList.add('hidden'));
            
            // Show barra de navegação for non-inicial pages
            if (page !== 'inicial') {
                document.getElementById('barra-navegacao').classList.remove('hidden');
            } else {
                document.getElementById('barra-navegacao').classList.add('hidden');
            }
            
            // Show requested page
            document.getElementById(page + '-page').classList.remove('hidden');
            currentPage = page;

            // Add animation
            const pageElement = document.getElementById(page + '-page');
            pageElement.style.opacity = '0';
            pageElement.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                pageElement.style.transition = 'all 0.5s ease-out';
                pageElement.style.opacity = '1';
                pageElement.style.transform = 'translateY(0)';
            }, 50);
        }



        // Show process detail
        function detalharProcessos(processId) {
            const process = processes[processId];
            if (!process) {
                console.warn('Process not found, mostrando conteúdo padrão:', processId);
            }

            // Build a safe title: use defined title or humanize the id
            const title = process && process.title ? process.title : processId.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

            // Generate content or use default structured Lorem Ipsum
            const content = (process && process.content) || `
                <h2 class="text-3xl font-bold text-gray-800 mb-6">${title}</h2>

                <div class="bg-blue-50 border-l-4 border-blue-500 p-6 mb-8">
                    <h3 class="text-xl font-bold text-blue-800 mb-2">O que é?</h3>
                    <p class="text-blue-700">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.</p>
                </div>

                <div class="grid md:grid-cols-2 gap-8 mb-8">
                    <div class="bg-white rounded-lg p-6 shadow-lg">
                        <h4 class="text-lg font-bold text-gray-800 mb-4">Como Funciona</h4>
                        <ul class="space-y-2 text-gray-600">
                            <li>• Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
                            <li>• Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</li>
                            <li>• Ut enim ad minim veniam, quis nostrud exercitation ullamco.</li>
                            <li>• Duis aute irure dolor in reprehenderit in voluptate velit.</li>
                            <li>• Excepteur sint occaecat cupidatat non proident.</li>
                        </ul>
                    </div>

                    <div class="bg-white rounded-lg p-6 shadow-lg">
                        <h4 class="text-lg font-bold text-gray-800 mb-4">Principais Indicadores</h4>
                        <ul class="space-y-2 text-gray-600">
                            <li>• Lorem ipsum dolor sit amet.</li>
                            <li>• Sed do eiusmod tempor.</li>
                            <li>• Incididunt ut labore et dolore.</li>
                            <li>• Magna aliqua ut enim ad minim.</li>
                            <li>• Relevância e frequência de ocorrências.</li>
                        </ul>
                    </div>
                </div>

                <div class="bg-gray-50 rounded-lg p-6">
                    <h4 class="text-lg font-bold text-gray-800 mb-4">Importância Estratégica</h4>
                    <p class="text-gray-600 leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                </div>
            `;

            document.getElementById('conteudo-processo').innerHTML = content;
            showPage('processo');
        }

        // Initialize when page loads
        window.addEventListener('load', init);

        // Handle browser back button
        window.addEventListener('popstate', function(event) {
            if (event.state && event.state.page) {
                showPage(event.state.page);
            }
        });

        // Add smooth scroll behavior
        document.documentElement.style.scrollBehavior = 'smooth';