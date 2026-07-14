import styled, { css } from "styled-components";

const Row = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.6rem;

  ${(props) =>
    props.type === "horizontal" &&
    css`
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      gap: 0; /* optional: remove vertical gap for horizontal */
    `}
`;

export default Row;
