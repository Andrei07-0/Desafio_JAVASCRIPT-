
class Carousel {
    constructor(id, title, url, imagePath) {
        this.id = id;
        this.title = title;
        this.url = url;
        this.imagePath = imagePath;
    }

    static slides = [
        new Carousel(1, "Esta é a nova Ranger 2022.", "lancamento.html", "img/imagem_1.jpg"),
        new Carousel(2, "Essa é a Nossa Historia.", "lancamento.html", "img/imagem_2.jpg"),
        new Carousel(3, "Esta é a Nova Bronco 2022.", "lancamento.html", "img/imagem_3.jpg")
    ];

    static currentIndex = 0;

    
    static showSlide(index) {
        
        if (index >= this.slides.length) {
            this.currentIndex = 0; 
        } else if (index < 0) {
            this.currentIndex = this.slides.length - 1; 
        } else {
            this.currentIndex = index;
        }

        const currentSlide = this.slides[this.currentIndex];
        
        const carouselDiv = document.getElementById('carousel');
        const carouselTitleDiv = document.getElementById('carousel-title');

        if (carouselDiv && carouselTitleDiv) {
            carouselDiv.innerHTML = `
                <a href="${currentSlide.url}">
                    <img src="${currentSlide.imagePath}" alt="${currentSlide.title}" class="imagem-principal">
                </a>`;
            
            carouselTitleDiv.innerHTML = `
                <p>${currentSlide.title} <a href="${currentSlide.url}">clique aqui</a></p>`;
        }
    }

    
    static next() {
        this.showSlide(this.currentIndex + 1);
    }

    
    static previous() {
        this.showSlide(this.currentIndex - 1);
    }


    static start() {
        
        this.showSlide(0);

        
        document.getElementById('next-btn').addEventListener('click', () => this.next());
        document.getElementById('prev-btn').addEventListener('click', () => this.previous());

       
        setInterval(() => {
            this.next();
        }, 3000); 
        
    }
}


window.onload = function() {
    if (document.getElementById('carousel')) {
        Carousel.start();
    }
};