// THEMES: copy one, rename it, change the values. Missing values fall back to retro.css.
import spiral from '../public/backgrounds/SpiralBG.jpeg'

export const THEMES = {
  
  mainMenu: {
    wallpaper: spiral,
    //wallpaperRepeat: 'no-repeat',
    wallpaperPosition: 'center',
    wallpaperSize: 'cover',
    page: '#0a100d',
    box: '#0a100d',
    text: '#b9baa3',
    title: '#b9baa3',
    link: '#b9baa3',
    hover: '#902923',
    //border: '6px outset #902923',
    //frame: '12px groove #902923',
  },

  myspacePink: {
    wallpaper: 'https://content.pimp-my-profile.com/i59/6/10/28/f_5333419e0e.jpg',
    page: '#2b0a1c',
    box: 'rgba(0,0,0,.9)',
    text: '#ffc0cb',
    link: '#ffc0cb',
    hover: '#ff1493',
    border: '6px outset #ee2288',
    frame: '12px groove #ee2288',
    //credit: { text: 'MySpace layout from Pimp My Profile', url: 'https://www.pimp-my-profile.com/' },
  },
  myspaceRed: {
    wallpaper: 'https://wallpapercave.com/wp/wp8273746.jpg',
    //wallpaperRepeat: 'no-repeat',
    wallpaperPosition: 'center',
    wallpaperSize: 'cover',
    page: '#fefefe',
    box: '#000',
    text: '#fff',
    link: '#00ff3c',
    hover: '#b6ce00',
    title: '#ffa500',
    border: '2px solid #c90000',
    frame: '6px groove #c90000',
    //credit: { text: 'Myspace Layouts', url: 'https://www.fillster.com/myspace-layouts/' },
  },

  web90s: {
    page: '#008080',
    box: '#c0c0c0',
    text: '#000',
    link: '#0000ee',
    hover: '#ff0000',
    title: '#000080',
    border: '4px outset #fff',
    font: "'Times New Roman', serif",
    size: '17px',
  },
}
