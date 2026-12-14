LIBRARY IEEE;
USE IEEE.std_logic_1164.ALL;

ENTITY im_a_big_entity IS
    GENERIC (
        SCALING_FACTOR  :INTEGER RANGE 2 TO 100 := 34;
        SCALING_RATIO   : POSITIVE := 2;
        SCALING_MODE    : STD_LOGIC:='1';
        SCALING_EN      : BOOLEAN := TRUE
    );
    PORT (
        clk      : IN STD_ULOGIC;
        rst      : IN STD_ULOGIC;
        data_in  : IN STD_ULOGIC_VECTOR(3 DOWNTO 0);
        data_out : OUT INTEGER
    );
END ENTITY;