// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function() {
    // Inicialização das funcionalidades
    initThemeToggle();
    initMobileMenu();
    initSmoothScrolling();
    initFormValidation();
    initActiveNavigation();
    initAnimations();
});

// ===== ALTERNÂNCIA DE TEMA =====
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('.theme-icon');
    
    // Verifica se há tema salvo no localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
    }
    
    // Event listener para o botão de tema
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        
        // Adiciona animação ao botão
        themeToggle.style.transform = 'scale(0.9)';
        setTimeout(() => {
            themeToggle.style.transform = 'scale(1)';
        }, 150);
    });
    
    function updateThemeIcon(theme) {
        themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
}

// ===== MENU MOBILE =====
function initMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    
    // Toggle do menu mobile
    mobileMenuToggle.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
        
        // Animação do ícone hambúrguer
        const spans = mobileMenuToggle.querySelectorAll('span');
        if (mobileMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
    
    // Fecha o menu ao clicar em um link
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
            
            // Reset do ícone hambúrguer
            const spans = mobileMenuToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });
    
    // Fecha o menu ao clicar fora dele
    document.addEventListener('click', function(e) {
        if (!mobileMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
            mobileMenu.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
            
            // Reset do ícone hambúrguer
            const spans = mobileMenuToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// ===== NAVEGAÇÃO SUAVE =====
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== NAVEGAÇÃO ATIVA =====
function initActiveNavigation() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function updateActiveNav() {
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // Remove active de todos os links
                navLinks.forEach(link => link.classList.remove('active'));
                
                // Adiciona active ao link correspondente
                const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }
    
    // Atualiza na rolagem
    window.addEventListener('scroll', updateActiveNav);
    
    // Atualiza no carregamento
    updateActiveNav();
}

// ===== VALIDAÇÃO DO FORMULÁRIO =====
function initFormValidation() {
    const form = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    
    // Event listeners para validação em tempo real
    nameInput.addEventListener('blur', () => validateName());
    emailInput.addEventListener('blur', () => validateEmail());
    messageInput.addEventListener('blur', () => validateMessage());
    
    // Event listener para o envio do formulário
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Limpa erros anteriores
        clearErrors();
        
        // Valida todos os campos
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();
        
        // Se todos os campos são válidos, simula o envio
        if (isNameValid && isEmailValid && isMessageValid) {
            simulateFormSubmission();
        } else {
            // Foca no primeiro campo com erro
            const firstError = form.querySelector('.error-message:not(:empty)');
            if (firstError) {
                const fieldWithError = firstError.previousElementSibling;
                fieldWithError.focus();
            }
        }
    });
    
    function validateName() {
        const name = nameInput.value.trim();
        const errorElement = document.getElementById('name-error');
        
        if (name === '') {
            showError(errorElement, 'O nome é obrigatório.');
            return false;
        } else if (name.length < 2) {
            showError(errorElement, 'O nome deve ter pelo menos 2 caracteres.');
            return false;
        } else if (!/^[a-zA-ZÀ-ÿ\s]+$/.test(name)) {
            showError(errorElement, 'O nome deve conter apenas letras e espaços.');
            return false;
        } else {
            clearError(errorElement);
            return true;
        }
    }
    
    function validateEmail() {
        const email = emailInput.value.trim();
        const errorElement = document.getElementById('email-error');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (email === '') {
            showError(errorElement, 'O email é obrigatório.');
            return false;
        } else if (!emailRegex.test(email)) {
            showError(errorElement, 'Por favor, insira um email válido (exemplo: usuario@dominio.com).');
            return false;
        } else {
            clearError(errorElement);
            return true;
        }
    }
    
    function validateMessage() {
        const message = messageInput.value.trim();
        const errorElement = document.getElementById('message-error');
        
        if (message === '') {
            showError(errorElement, 'A mensagem é obrigatória.');
            return false;
        } else if (message.length < 10) {
            showError(errorElement, 'A mensagem deve ter pelo menos 10 caracteres.');
            return false;
        } else if (message.length > 1000) {
            showError(errorElement, 'A mensagem deve ter no máximo 1000 caracteres.');
            return false;
        } else {
            clearError(errorElement);
            return true;
        }
    }
    
    function showError(errorElement, message) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
        
        // Adiciona classe de erro ao campo
        const field = errorElement.previousElementSibling;
        field.style.borderColor = '#ef4444';
        field.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.1)';
    }
    
    function clearError(errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
        
        // Remove classe de erro do campo
        const field = errorElement.previousElementSibling;
        field.style.borderColor = '';
        field.style.boxShadow = '';
    }
    
    function clearErrors() {
        const errorElements = form.querySelectorAll('.error-message');
        errorElements.forEach(clearError);
    }
    
    function simulateFormSubmission() {
        // Desabilita o botão de envio
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        submitButton.disabled = true;
        submitButton.textContent = 'Enviando...';
        
        // Simula delay de envio
        setTimeout(() => {
            // Limpa o formulário
            form.reset();
            
            // Reabilita o botão
            submitButton.disabled = false;
            submitButton.textContent = originalText;
            
            // Mostra modal de sucesso
            showSuccessModal();
            
        }, 2000); // Simula 2 segundos de envio
    }
}

// ===== MODAL DE SUCESSO =====
function showSuccessModal() {
    const modal = document.getElementById('success-modal');
    const closeBtn = modal.querySelector('.modal-close');
    
    // Mostra o modal
    modal.style.display = 'block';
    
    // Adiciona animação de entrada
    setTimeout(() => {
        modal.querySelector('.modal-content').style.transform = 'translate(-50%, -50%) scale(1)';
        modal.querySelector('.modal-content').style.opacity = '1';
    }, 10);
    
    // Event listener para fechar o modal
    closeBtn.addEventListener('click', closeModal);
    
    // Fecha o modal ao clicar fora dele
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Fecha o modal com a tecla ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
    
    // Fecha automaticamente após 5 segundos
    setTimeout(closeModal, 5000);
    
    function closeModal() {
        modal.style.display = 'none';
        modal.querySelector('.modal-content').style.transform = 'translate(-50%, -50%) scale(0.8)';
        modal.querySelector('.modal-content').style.opacity = '0';
    }
}

// ===== ANIMAÇÕES =====
function initAnimations() {
    // Intersection Observer para animações de entrada
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observa elementos para animação
    const animatedElements = document.querySelectorAll(
        '.project-card, .skill-item, .education-item, .course-item, .timeline-item, .profile-card'
    );
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// ===== FUNCIONALIDADES ADICIONAIS =====

// Efeito de digitação no título (opcional)
function typewriterEffect() {
    const titleElement = document.querySelector('.hero-title .highlight');
    if (!titleElement) return;
    
    const text = titleElement.textContent;
    titleElement.textContent = '';
    
    let i = 0;
    const timer = setInterval(() => {
        titleElement.textContent += text.charAt(i);
        i++;
        
        if (i >= text.length) {
            clearInterval(timer);
        }
    }, 100);
}

// Contador de caracteres para textarea
function initCharacterCounter() {
    const messageTextarea = document.getElementById('message');
    if (!messageTextarea) return;
    
    const maxLength = 1000;
    const counter = document.createElement('div');
    counter.className = 'character-counter';
    counter.style.cssText = `
        text-align: right;
        font-size: 0.8rem;
        color: var(--text-muted);
        margin-top: 0.25rem;
    `;
    
    messageTextarea.parentNode.appendChild(counter);
    
    function updateCounter() {
        const currentLength = messageTextarea.value.length;
        counter.textContent = `${currentLength}/${maxLength} caracteres`;
        
        if (currentLength > maxLength * 0.9) {
            counter.style.color = '#ef4444';
        } else {
            counter.style.color = 'var(--text-muted)';
        }
    }
    
    messageTextarea.addEventListener('input', updateCounter);
    updateCounter();
}

// Scroll suave para o topo
function initScrollToTop() {
    const scrollButton = document.createElement('button');
    scrollButton.innerHTML = '↑';
    scrollButton.className = 'scroll-to-top';
    scrollButton.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: var(--accent-primary);
        color: white;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
    `;
    
    document.body.appendChild(scrollButton);
    
    // Mostra/esconde o botão baseado na posição do scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollButton.style.opacity = '1';
            scrollButton.style.visibility = 'visible';
        } else {
            scrollButton.style.opacity = '0';
            scrollButton.style.visibility = 'hidden';
        }
    });
    
    // Scroll para o topo ao clicar
    scrollButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Inicializa funcionalidades adicionais
document.addEventListener('DOMContentLoaded', function() {
    initCharacterCounter();
    initScrollToTop();
    
    // Opcional: ativa o efeito de digitação após 1 segundo
    // setTimeout(typewriterEffect, 1000);
});

// ===== UTILITÁRIOS =====

// Debounce function para otimizar performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function para scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Otimiza eventos de scroll
window.addEventListener('scroll', throttle(function() {
    // Eventos de scroll otimizados podem ser adicionados aqui
}, 16)); // ~60fps

// Detecta se o usuário prefere movimento reduzido
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Desabilita animações para usuários que preferem movimento reduzido
    document.documentElement.style.setProperty('--animation-duration', '0s');
}

// Log de inicialização (pode ser removido em produção)
console.log('🚀 Portfólio carregado com sucesso!');
console.log('📧 Contato: maicon.sbotelho@hotmail.com');
console.log('💼 LinkedIn: https://linkedin.com/in/maiconbotelho/');
console.log('💻 GitHub: https://github.com/maiconsbotelho');

// Previne erros de console em navegadores mais antigos
if (!window.console) {
    window.console = {
        log: function() {},
        error: function() {},
        warn: function() {}
    };
}