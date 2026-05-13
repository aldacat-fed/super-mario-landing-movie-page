import marioImg from '../../assets/img/SM-solo-card.avif';
import peachImg from '../../assets/img/peach-solo-card.avif';
import luigiImg from '../../assets/img/luigi-solo-card.avif';

export function initModal() {
    const modal = document.getElementById('info-modal');
    const modalData = document.getElementById('modal-data');
    const closeBtn = document.querySelector('.close-modal');

    const characters = {
        mario: {
            name: "MARIO",
            bio: "The main hero of the Mushroom Kingdom. Mario is always bright and cheerful and instantly recognizable with his blue overalls, red cap, and trademark moustache.<br><br>He's a trusted friend of Princess Peach, and he and his brother Luigi are known across the land for their acts of bravery.<br><br>Mario excels at sports including tennis, golf, baseball, soccer, and even kart racing. He's good at all of them! He's a plumber by profession but is really a jack of all trades.<br><br>He uses his masterful jumping ability and a variety of power-ups to take on his archrival, Bowser."
            , img: marioImg
        },
        peach: {
            name: "PRINCESS PEACH",
            bio: "The beloved princess of the Mushroom Kingdom. She's extremely kind and is always working to create a world where everyone can live together happily. Her signature pink dress is quite lovely.<br><br>Princess Peach is always game for a variety of sports, and also enjoys baking and cooking.<br><br>Princess Peach and Mario are good friends and help each other out whenever they can."
            , img: peachImg
        },
        luigi: {
            name: "LUIGI",
            bio: "Mario's brother and fellow hero of the Mushroom Kingdom. Luigi is instantly recognizable in his trademark green hat and green shirt.<br><br>Luigi is kind but can be a bit nervous, especially around ghosts. However, his abilities are on par with Mario's, so when these brothers team up, there's nothing they can't achieve.<br><br>Luigi is taller and can jump higher than Mario. If you look closely, you may also notice that the shape of his moustache is a bit different as well."
            ,img: luigiImg
        }
    };

    document.querySelectorAll('.open-modal').forEach(img => {
        img.style.cursor = "pointer";
        img.addEventListener('click', () => {
            const charKey = img.getAttribute('data-character');
            const info = characters[charKey];

            if (info) {
                modalData.innerHTML = `
                    <div class="modal-text-content">
                    <h2>${info.name}:</h2>
                    <p>${info.bio}</p>
                    <img src="${info.img}" alt="${info.name}">
                    </div>
                `;
                modal.style.display = "block";
                if (window.innerWidth > 768) {
                document.body.style.overflow = "hidden";
                }
            }
        });
    });

    const closeModal = () => {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    };

    closeBtn.onclick = closeModal;
    modal.addEventListener('click', closeModal);

    console.log("Modal system initialized");
}
