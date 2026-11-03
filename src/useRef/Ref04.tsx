import React, { useRef } from 'react'
import firstimg from '../assets/cafe.jpg';
import secondimg from '../assets/car01.jpg';
import thirdimg from '../assets/car02.jpg';

export const Ref04 = () => {
    const listRef = useRef<HTMLUListElement | null>(null);

    function scrollToIndex(index: number) {
        const listNode = listRef.current;
        console.log(listNode)
        if(listNode) {
            const imgNode = listNode?.querySelectorAll('li > img')[index];
            imgNode.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest',
                inline: 'center',
            })
        }
    }

    return (
        <div>
            <nav>
                <button onClick={() => scrollToIndex(0)}>
                    First
                </button>
                <button onClick={() => scrollToIndex(1)}>
                    Second
                </button>
                <button onClick={() => scrollToIndex(2)}>
                    Third
                </button>
            </nav>
            <div>
                <ul style={style.ul} ref={listRef}>
                    <li style={style.li}>
                        <img style={style.img} src={firstimg} alt="First" />
                    </li>
                    <li style={style.li}>
                        <img style={style.img} src={secondimg} alt="Second" />
                    </li>
                    <li style={style.li}>
                        <img style={style.img} src={thirdimg} alt="Third" />
                    </li>
                </ul>
            </div>
        </div>
    )
}


const style: Record<'ul' | 'li' | 'img', React.CSSProperties> = {
    ul: {
        display: 'flex',
        listStyle: 'none',
        overflowX: 'scroll',
        width: '100%',
    },
    li: {
        width: '100%',
        flexShrink: 0,
    },
    img: {
        display: 'block',
        width: '100%',
        height: 'auto',
        objectFit: 'contain'
    }
}
