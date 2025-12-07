import Head from "next/head";
import { useState, useEffect } from "react";
import styles from "@/styles/Home.module.css";

export default function Home() {
  const [page, setPage] = useState<'letter' | 'confession' | 'success'>('letter');
  const [showRain, setShowRain] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });

  // Your confession letter - Edit this!
  const letter = `Evelyne Catherine yang ku cinta,

Catherine aku dah lama pengen bilang ini ke kamu, tapi aku ya memang cemen wkwkwk, aku pas pertama kali ketemu kamu di chat dan main roblox aku merasa kita cocok
dan aku suka cara kamu yang asik buat diajak curhat,ngobrol, aku suka sama kamu karena kamu yang bisa ngertiin aku,tenangin aku selalu di sisi aku. kamu orang yang
mau temenin aku di saat aku down, kamu juga selalu dukung aku buat jadi lebih baik lagi, aku sayyang kamu walaupun kamu engga sempurna aku pun juga gak sempurna.
jadi catherine will you be my girlfriend? aku janji bakal jaga kamu, sayang kamu, dan bikin kamu bahagia selalu. 
With all my heart,i love you so much catherine
[Joaquin Si Ganteng]`;


  const createPhotoRain = () => {
    const container = document.getElementById('photo-rain');
    if (!container) return;

    // Array of photo filenames (add your photos to public/photos/ folder)
    const photos = [
      'photo1.jpg', 'photo2.jpg', 'photo3.jpg', 'photo4.jpg', 'photo5.jpg',
      'photo6.jpg', 'photo7.jpg', 'photo8.jpg', 'photo9.jpg', 'photo10.jpg',
      'photo11.jpg', 'photo12.jpg', 'photo13.jpg', 'photo14.jpg', 'photo15.jpg',
      'photo16.jpg', 'photo17.jpg', 'photo18.jpg', 'photo19.jpg', 'photo20.jpg',
      'photo21.jpg', 'photo22.jpg', 'photo23.jpg'
    ];

    // Create multiple falling photos
    for (let i = 0; i < 40; i++) {
      setTimeout(() => {
        const photoDiv = document.createElement('div');
        photoDiv.className = styles.fallingPhoto;
        photoDiv.style.left = Math.random() * 100 + '%';
        photoDiv.style.animationDelay = Math.random() * 2 + 's';
        photoDiv.style.animationDuration = (Math.random() * 3 + 4) + 's';
        
        // Create image element with random photo
        const img = document.createElement('img');
        const randomPhoto = photos[Math.floor(Math.random() * photos.length)];
        img.src = `/photos/${randomPhoto}`;
        img.alt = 'Memory';
        img.style.width = '100%';
        img.style.height = '100%';
        img.style.objectFit = 'cover';
        img.style.borderRadius = '10px';
        
        photoDiv.appendChild(img);
        container.appendChild(photoDiv);

        // Remove after animation
        setTimeout(() => {
          photoDiv.remove();
        }, 7000);
      }, i * 150);
    }
  };

  useEffect(() => {
    if (showRain) {
      createPhotoRain();
    }
  }, [showRain]);

  const handleNextToConfession = () => {
    setPage('confession');
  };

  const handleYes = () => {
    setShowRain(true);
    setPage('success');
  };

  const handleNoHover = () => {
    const randomX = Math.random() * 80;
    const randomY = Math.random() * 80;
    setNoButtonPos({ x: randomX, y: randomY });
  };

  return (
    <>
      <Head>
        <title>I Have Something to Tell You... 💕</title>
        <meta name="description" content="A special confession" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <div className={styles.container}>
        <div id="photo-rain" className={styles.photoRain}></div>
        
        {page === 'letter' && (
          <div className={styles.letterBox}>
            <h1 className={styles.title}>I Have Something to Tell You 💌</h1>
            <p className={styles.letterInstruction}>
              I wrote you a letter from my heart...<br/>
              Please read it before you go to the next page
            </p>
            <div className={styles.letterDisplay}>
              <p className={styles.letterDisplayText}>{letter}</p>
            </div>
            <button 
              className={`${styles.button} ${styles.nextButton}`}
              onClick={handleNextToConfession}
            >
              Next ➜
            </button>
          </div>
        )}

        {page === 'confession' && (
          <div className={styles.confessionBox}>
            <h1 className={styles.title}>Hey You! 💕</h1>
            <div className={styles.letterPreview}>
              <p className={styles.letterPreviewText}>{letter}</p>
            </div>
            <p className={styles.message}>
              <strong>So... Will you be mine? 💖</strong>
            </p>
            
            <div className={styles.buttonContainer}>
              <button 
                className={`${styles.button} ${styles.yesButton}`}
                onClick={handleYes}
              >
                YES! 💕
              </button>
              <button 
                className={`${styles.button} ${styles.noButton}`}
                style={{
                  position: 'absolute',
                  left: `${noButtonPos.x}%`,
                  top: `${noButtonPos.y}%`,
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={handleNoHover}
                onTouchStart={handleNoHover}
              >
                No
              </button>
            </div>
          </div>
        )}

        {page === 'success' && (
          <div className={styles.successBox}>
            <h1 className={styles.successTitle}>Yay!! 🎉💕</h1>
            <p className={styles.successMessage}>
              You just made me the happiest person! 🥰<br/>
              I promise to always make you smile 😊💖
            </p>
            <div className={styles.hearts}>
              <span>💕</span>
              <span>💖</span>
              <span>💕</span>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
