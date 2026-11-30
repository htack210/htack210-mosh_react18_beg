import { useState } from 'react';
import styles from './ListGroup.module.css';

interface ListGroupProps {
    items: string[];
    heading: string;
    onSelectItem: (index: number, item: string) => void;
}

function ListGroup({ items, heading, onSelectItem }: ListGroupProps) {

    const [selectedIndex, setSelectedIndex] = useState(-1);

    return (
        <>
            <h1>{heading}</h1>
            {items.length === 0 && <p>No item(s) found.</p>}
            <ul className={[styles.listGroup, styles.container].join(' ')}>
                {items.map((item, index) => (
                    <li className={selectedIndex === index ? styles.listGroupItem + ' ' + styles.active : styles.listGroupItem}
                        key={index}
                        onClick={() => {
                            setSelectedIndex(index);
                            onSelectItem(index, item);
                        }}
                    >
                        {item}
                    </li>
                ))}
            </ul >
        </>);

}

export default ListGroup;