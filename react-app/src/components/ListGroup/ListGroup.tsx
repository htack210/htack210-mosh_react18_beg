import { useState } from 'react';
import './ListGroup.css';
import styled from 'styled-components'

const StyledUl = styled.ul`
    list-style: none;
    padding: 5px;
`;

const StyledContainer = styled.div`
    background: LightSkyBlue;
    max-width: 600px;
`;

const ListItem = styled.li`
    cursor: pointer;
    padding: 8px;
    &:hover {
        background: lightgray;
    }
    &.active {
        background: gray;
        color: white;
    }
`;

interface ListGroupProps {
    items: string[];
    heading: string;
    onSelectItem: (index: number, item: string) => void;
}

function ListGroup({ items, heading, onSelectItem }: ListGroupProps) {

    const [selectedIndex, setSelectedIndex] = useState(-1);

    return (
        <StyledContainer>
            <h1>{heading}</h1>
            {items.length === 0 && <p>No item(s) found.</p>}
            <StyledUl>
                {items.map((item, index) => (
                    <ListItem
                        className={selectedIndex === index ? "active" : ""}
                        key={index}
                        onClick={() => {
                            setSelectedIndex(index);
                            onSelectItem(index, item);
                        }}
                    >
                        {item}
                    </ListItem>
                ))}
            </StyledUl>
        </StyledContainer>);

}

export default ListGroup;