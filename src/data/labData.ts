export interface LabInfo {
  id: number;
  title: string;
  subtitle: string;
  objectives: string[];
  theory: string;
  experiments: {
    title: string;
    description: string;
    booleanExpr?: string;
    truthTable?: { inputs: string[]; outputs: string[]; rows: { in: string[]; out: string[] }[] };
    schematicDesc?: string;
    timingWaveform?: string;
    codeEntity: string;
    codeArchitecture: string;
    testbench?: string;
  }[];
  postLab: {
    question: string;
    answer: string;
    code?: string;
  }[];
  vivaQuestions: {
    question: string;
    answer: string;
  }[];
}

export const LABS_DATA: LabInfo[] = [
  {
    id: 0,
    title: "Lab 0: Introduction to VHDL",
    subtitle: "VHSIC Hardware Description Language Fundamentals & Toolflows",
    objectives: [
      "Discuss the purpose and uses of VHDL.",
      "Discuss the modelling styles supported by VHDL.",
      "Discuss all five VHDL design units.",
      "Discuss the data types used in VHDL.",
      "Discuss the simulation and synthesis tools in VHDL."
    ],
    theory: "VHDL stands for VHSIC (Very High Speed Integrated Circuit) Hardware Description Language. It is an IEEE standard hardware description language used in electronic design automation to describe digital and mixed-signal systems such as FPGAs and ASICs.\n\n1. Modeling Styles in VHDL:\n- Behavioral Modeling: Describes the circuit in terms of algorithmic behavior using process statements, sequential statements, if-else, case statements.\n- Dataflow Modeling (Concurrent): Describes the flow of data through the circuit using concurrent signal assignments (<=) and logical operators (and, or, not, xor).\n- Structural Modeling: Describes the circuit as a hierarchical interconnection of components.\n\n2. Five VHDL Design Units:\n- Entity: Defines the external interface (ports, inputs, outputs) of the circuit.\n- Architecture: Defines internal behavior, dataflow, or structure.\n- Configuration: Binds an entity to a specific architecture.\n- Package: Declares shared constants, types, components, and functions.\n- Package Body: Contains actual definitions for subprograms.\n\n3. Key Data Types:\n- bit / bit_vector: Values '0' and '1'.\n- std_logic / std_logic_vector: Supports 9-state logic ('U', 'X', '0', '1', 'Z', 'W', 'L', 'H', '-').\n- boolean: TRUE and FALSE.\n- integer: Numeric range values.\n\n4. EDA Tools:\n- Simulation: ModelSim, QuestaSim, GHDL.\n- Synthesis & Implementation: Xilinx Vivado, Intel Quartus Prime.",
    experiments: [
      {
        title: "Standard VHDL Design Unit Template",
        description: "An example showing Entity and Architecture structure for a basic circuit.",
        booleanExpr: "Y = A AND B",
        truthTable: {
          inputs: ["A", "B"],
          outputs: ["Y"],
          rows: [
            { in: ["0", "0"], out: ["0"] },
            { in: ["0", "1"], out: ["0"] },
            { in: ["1", "0"], out: ["0"] },
            { in: ["1", "1"], out: ["1"] }
          ]
        },
        schematicDesc: "Two input pins (A, B) connected to an AND gate primitive, driving output pin Y.",
        timingWaveform: "A: _--_--, B: ____----, Y: ________",
        codeEntity: `library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity sample_circuit is
    Port ( A, B : in STD_LOGIC;
           Y    : out STD_LOGIC);
end sample_circuit;`,
        codeArchitecture: `architecture Behavioral of sample_circuit is
begin
    Y <= A and B;
end Behavioral;`,
        testbench: `library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity tb_sample_circuit is
end tb_sample_circuit;

architecture sim of tb_sample_circuit is
    signal A, B : STD_LOGIC := '0';
    signal Y    : STD_LOGIC;
begin
    uut: entity work.sample_circuit port map (A => A, B => B, Y => Y);
    
    stim_process: process
    begin
        A <= '0'; B <= '0'; wait for 10 ns;
        A <= '0'; B <= '1'; wait for 10 ns;
        A <= '1'; B <= '0'; wait for 10 ns;
        A <= '1'; B <= '1'; wait for 10 ns;
        wait;
    end process;
end sim;`
      }
    ],
    postLab: [
      {
        question: "What is the primary difference between a hardware description language (HDL) and a conventional programming language like C?",
        answer: "C executes instructions sequentially on a microprocessor, whereas VHDL describes concurrent hardware operations happening simultaneously across physical logic gates and wires."
      },
      {
        question: "Why is std_logic preferred over the standard bit type in modern FPGA design?",
        answer: "std_logic supports 9-value logic (IEEE 1164 standard), including high-impedance ('Z'), unknown ('X'), and weak signals, essential for modeling tri-state buses and real-world hardware."
      }
    ],
    vivaQuestions: [
      { question: "What does VHDL stand for?", answer: "VHSIC (Very High Speed Integrated Circuit) Hardware Description Language." },
      { question: "Name the three main modeling styles in VHDL.", answer: "Behavioral, Dataflow (Concurrent), and Structural." },
      { question: "What are the 5 VHDL design units?", answer: "Entity, Architecture, Configuration, Package, and Package Body." }
    ]
  },
  {
    id: 1,
    title: "Lab 1: Implementation and Verification of Basic Logic Gates",
    subtitle: "AND, OR, NOT, NAND, NOR, and XOR Gate Design",
    objectives: [
      "Investigation of the logic behavior of various gates: AND, OR, NOT, NAND, NOR, XOR."
    ],
    theory: "Basic logic gates are the fundamental building blocks of digital integrated circuits. In VHDL, these can be modeled using dataflow concurrency with operators like and, or, not, nand, nor, xor, and xnor.",
    experiments: [
      {
        title: "1. Basic Logic Gates Suite",
        description: "Implementation of all 6 basic logic gates using concurrent signal assignment in VHDL.",
        booleanExpr: "Y_AND = A·B, Y_OR = A+B, Y_NOT = A', Y_NAND = (A·B)', Y_NOR = (A+B)', Y_XOR = A ⊕ B",
        truthTable: {
          inputs: ["A", "B"],
          outputs: ["AND", "OR", "NOT(A)", "NAND", "NOR", "XOR"],
          rows: [
            { in: ["0", "0"], out: ["0", "0", "1", "1", "1", "0"] },
            { in: ["0", "1"], out: ["0", "1", "1", "1", "0", "1"] },
            { in: ["1", "0"], out: ["0", "1", "0", "1", "0", "1"] },
            { in: ["1", "1"], out: ["1", "1", "0", "0", "0", "0"] }
          ]
        },
        schematicDesc: "Individual gate symbols receiving inputs A and B and generating respective gate outputs.",
        timingWaveform: "A: 0->1->0->1, B: 0->0->1->1, Outputs toggle according to gate logic table with zero delay model.",
        codeEntity: `library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity basic_gates is
    Port ( A, B : in STD_LOGIC;
           y_and, y_or, y_not, y_nand, y_nor, y_xor : out STD_LOGIC);
end basic_gates;`,
        codeArchitecture: `architecture Dataflow of basic_gates is
begin
    y_and  <= A and B;
    y_or   <= A or B;
    y_not  <= not A;
    y_nand <= A nand B;
    y_nor  <= A nor B;
    y_xor  <= A xor B;
end Dataflow;`,
        testbench: `library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity tb_basic_gates is
end tb_basic_gates;

architecture sim of tb_basic_gates is
    signal A, B : STD_LOGIC := '0';
    signal y_and, y_or, y_not, y_nand, y_nor, y_xor : STD_LOGIC;
begin
    uut: entity work.basic_gates 
        port map (A=>A, B=>B, y_and=>y_and, y_or=>y_or, y_not=>y_not, y_nand=>y_nand, y_nor=>y_nor, y_xor=>y_xor);
    
    stim_process: process
    begin
        A <= '0'; B <= '0'; wait for 10 ns;
        A <= '0'; B <= '1'; wait for 10 ns;
        A <= '1'; B <= '0'; wait for 10 ns;
        A <= '1'; B <= '1'; wait for 10 ns;
        wait;
    end process;
end sim;`
      }
    ],
    postLab: [
      {
        question: "Which gates are known as universal gates & why?",
        answer: "NAND and NOR gates are known as universal gates because any boolean function or logic gate can be implemented using only NAND or only NOR gates."
      },
      {
        question: "Write the VHDL code to verify the XNOR gate.",
        answer: "Y <= A xnor B;",
        code: `library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity xnor_gate is
    Port ( A, B : in STD_LOGIC; Y : out STD_LOGIC);
end xnor_gate;

architecture behavioral of xnor_gate is
begin
    Y <= A xnor B;
end behavioral;`
      }
    ],
    vivaQuestions: [
      { question: "What is a universal gate?", answer: "A gate that can implement any Boolean function without needing any other gate type." },
      { question: "What is the output of an XOR gate when both inputs are 1?", answer: "0" },
      { question: "How do you write NOT in VHDL?", answer: "Using the not operator or NAND with tied inputs." }
    ]
  },
  {
    id: 2,
    title: "Lab 2: Design and Verification of Boolean Expressions Using Universal Gates",
    subtitle: "NAND/NOR Universal Implementation & Boolean Minimization",
    objectives: [
      "Design AND, OR, NOT, XOR using a universal NAND gate.",
      "Design a VHDL model for Z = A'D + A'C + AB'C'D' using NOR gates only.",
      "Design a VHDL model for Z = ABC + AD + C'D' using NAND gates only."
    ],
    theory: "Universal gates allow complete circuit realization with a single gate type. De Morgan's Laws and Boolean algebra are applied to transform SOP (Sum of Products) to NAND-NAND form and POS (Product of Sums) to NOR-NOR form.",
    experiments: [
      {
        title: "1. Boolean Expression using NAND gates only: Z = ABC + AD + C'D'",
        description: "Implementing two-level NAND circuit for Z = ABC + AD + C'D'.",
        booleanExpr: "Z = ( (ABC)' · (AD)' · (C'D')' )'",
        truthTable: {
          inputs: ["A", "B", "C", "D"],
          outputs: ["Z"],
          rows: [
            { in: ["0", "0", "0", "0"], out: ["1"] },
            { in: ["1", "1", "1", "0"], out: ["1"] },
            { in: ["0", "1", "1", "1"], out: ["0"] },
            { in: ["1", "0", "0", "1"], out: ["1"] }
          ]
        },
        schematicDesc: "First stage NAND gates generating product terms, fed into a final NAND gate acting as OR.",
        codeEntity: `library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity nand_expr is
    Port ( A, B, C, D : in STD_LOGIC;
           Z          : out STD_LOGIC);
end nand_expr;`,
        codeArchitecture: `architecture structural of nand_expr is
    signal term1, term2, term3 : STD_LOGIC;
begin
    term1 <= not (A and B and C);
    term2 <= not (A and D);
    term3 <= not ((not C) and (not D));
    Z     <= not (term1 and term2 and term3);
end structural;`,
        testbench: `library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity tb_nand_expr is
end tb_nand_expr;

architecture sim of tb_nand_expr is
    signal A, B, C, D : STD_LOGIC := '0';
    signal Z          : STD_LOGIC;
begin
    uut: entity work.nand_expr port map (A=>A, B=>B, C=>C, D=>D, Z=>Z);
    
    stim_process: process
    begin
        A <= '0'; B=>'0'; C=>'0'; D=>'0'; wait for 10 ns;
        A <= '1'; B=>'1'; C=>'1'; D=>'0'; wait for 10 ns;
        A <= '1'; B=>'0'; C=>'0'; D=>'1'; wait for 10 ns;
        wait;
    end process;
end sim;`
      }
    ],
    postLab: [
      {
        question: "Design the following gates using universal NOR gate: AND, OR, NOT, XOR, XNOR.",
        answer: "NOT: A nor A. OR: (A nor B) nor (A nor B). AND: (A nor A) nor (B nor B).",
        code: `Y <= not A; -- implemented as A nor A`
      }
    ],
    vivaQuestions: [
      { question: "Why are NAND and NOR called universal gates?", answer: "Because any logic function can be synthesized using only NAND or only NOR gates." }
    ]
  },
  {
    id: 3,
    title: "Lab 3: Design and Implement Boolean Circuits Using VHDL",
    subtitle: "Behavioral Descriptions, Minterms, and POS Combinational Logic",
    objectives: [
      "Design a VHDL model for 3-input function F = sum(1,3,4,6) using concurrent signal assignments.",
      "Design a VHDL model for simplified 4-input function F(A,B,C,D) = AB + BC + B'D' + AC'D'."
    ],
    theory: "Combinational logic circuits can be described directly in VHDL using truth table sum-of-minterms or product-of-maxterms using boolean operators.",
    experiments: [
      {
        title: "1. 3-Input Function F = sum(1, 3, 4, 6)",
        description: "Implementing sum of minterms using concurrent logical expressions.",
        booleanExpr: "F = A'B'C + A'BC + AB'C' + ABC'",
        truthTable: {
          inputs: ["A", "B", "C"],
          outputs: ["F"],
          rows: [
            { in: ["0", "0", "0"], out: ["0"] },
            { in: ["0", "0", "1"], out: ["1"] },
            { in: ["0", "1", "0"], out: ["0"] },
            { in: ["0", "1", "1"], out: ["1"] },
            { in: ["1", "0", "0"], out: ["1"] },
            { in: ["1", "0", "1"], out: ["0"] },
            { in: ["1", "1", "0"], out: ["1"] },
            { in: ["1", "1", "1"], out: ["0"] }
          ]
        },
        codeEntity: `library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity func_sum1 is
    Port ( A, B, C : in STD_LOGIC;
           F       : out STD_LOGIC);
end func_sum1;`,
        codeArchitecture: `architecture dataflow of func_sum1 is
begin
    F <= ((not A) and (not B) and C) or
         ((not A) and B and C) or
         (A and (not B) and (not C)) or
         (A and B and (not C));
end dataflow;`,
        testbench: `library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity tb_func_sum1 is
end tb_func_sum1;

architecture sim of tb_func_sum1 is
    signal A, B, C : STD_LOGIC := '0';
    signal F       : STD_LOGIC;
begin
    uut: entity work.func_sum1 port map (A=>A, B=>B, C=>C, F=>F);
    
    stim_process: process
    begin
        A <= '0'; B <= '0'; C <= '0'; wait for 10 ns;
        A <= '0'; B <= '0'; C <= '1'; wait for 10 ns;
        A <= '0'; B <= '1'; C <= '1'; wait for 10 ns;
        A <= '1'; B <= '0'; C <= '0'; wait for 10 ns;
        A <= '1'; B <= '1'; C <= '0'; wait for 10 ns;
        wait;
    end process;
end sim;`
      }
    ],
    postLab: [
      {
        question: "What is the difference between types Boolean {TRUE, FALSE} and bit {0, 1}?",
        answer: "Boolean is used for conditional evaluation, while bit represents physical binary hardware signals."
      }
    ],
    vivaQuestions: [
      { question: "What is a minterm?", answer: "A product term in which all variables appear in complemented or uncomplemented form." }
    ]
  },
  {
    id: 4,
    title: "Lab 4: Design and Implement Adder and Subtractor Circuits",
    subtitle: "Half Adder, Full Adder, Ripple Carry Adder & Structural Modeling",
    objectives: [
      "Design Half Adder and Half Subtractor using concurrent signal assignments.",
      "Design Full Adder using structural design approach and basic gates."
    ],
    theory: "Adders and subtractors are fundamental arithmetic circuits. Structural modeling in VHDL involves defining lower-level primitive gate components and instantiating them within an upper-level architecture.",
    experiments: [
      {
        title: "1. Half Adder",
        description: "Sum = A xor B, Carry = A and B",
        booleanExpr: "Sum = A ⊕ B, Carry = A·B",
        truthTable: {
          inputs: ["A", "B"],
          outputs: ["Sum", "Carry"],
          rows: [
            { in: ["0", "0"], out: ["0", "0"] },
            { in: ["0", "1"], out: ["1", "0"] },
            { in: ["1", "0"], out: ["1", "0"] },
            { in: ["1", "1"], out: ["0", "1"] }
          ]
        },
        codeEntity: `library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity half_adder is
    Port ( A, B : in STD_LOGIC;
           Sum, Carry : out STD_LOGIC);
end half_adder;`,
        codeArchitecture: `architecture dataflow of half_adder is
begin
    Sum   <= A xor B;
    Carry <= A and B;
end dataflow;`,
        testbench: `library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity tb_half_adder is
end tb_half_adder;

architecture sim of tb_half_adder is
    signal A, B : STD_LOGIC := '0';
    signal Sum, Carry : STD_LOGIC;
begin
    uut: entity work.half_adder port map (A=>A, B=>B, Sum=>Sum, Carry=>Carry);
    
    stim_process: process
    begin
        A <= '0'; B <= '0'; wait for 10 ns;
        A <= '0'; B <= '1'; wait for 10 ns;
        A <= '1'; B <= '0'; wait for 10 ns;
        A <= '1'; B <= '1'; wait for 10 ns;
        wait;
    end process;
end sim;`
      }
    ],
    postLab: [
      {
        question: "What is the difference between a half adder and a full adder?",
        answer: "A half adder adds two bits, whereas a full adder adds three bits including Carry-in."
      }
    ],
    vivaQuestions: [
      { question: "What is propagation delay in ripple carry adder?", answer: "Time taken for carry to propagate through all full adder stages." }
    ]
  },
  {
    id: 5,
    title: "Lab 5: Design and Implement Encoder and Decoder Circuits",
    subtitle: "Priority Encoder, Binary Decoder & 7-Segment Display Decoder",
    objectives: [
      "Design 4-to-2 Priority Encoder using concurrent signal assignments.",
      "Design One-Hot 2-to-4 Binary Decoder using selected signal assignments."
    ],
    theory: "Encoders compress inputs into binary codes, while decoders translate binary codes into discrete outputs.",
    experiments: [
      {
        title: "1. 2-to-4 Binary Decoder",
        description: "Using selected signal assignments in VHDL.",
        booleanExpr: "Y0 = En·A'B', Y1 = En·A'B, Y2 = En·AB', Y3 = En·AB",
        truthTable: {
          inputs: ["En", "Sel1", "Sel0"],
          outputs: ["Y3", "Y2", "Y1", "Y0"],
          rows: [
            { in: ["0", "0", "0"], out: ["0", "0", "0", "0"] },
            { in: ["1", "0", "0"], out: ["0", "0", "0", "1"] },
            { in: ["1", "0", "1"], out: ["0", "0", "1", "0"] },
            { in: ["1", "1", "0"], out: ["0", "1", "0", "0"] },
            { in: ["1", "1", "1"], out: ["1", "0", "0", "0"] }
          ]
        },
        codeEntity: `library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity decoder_2to4 is
    Port ( En : in STD_LOGIC;
           Sel : in STD_LOGIC_VECTOR(1 downto 0);
           Y   : out STD_LOGIC_VECTOR(3 downto 0));
end decoder_2to4;`,
        codeArchitecture: `architecture selected of decoder_2to4 is
begin
    with En & Sel select
        Y <= "0001" when "100",
             "0010" when "101",
             "0100" when "110",
             "1000" when "111",
             "0000" when others;
end selected;`,
        testbench: `library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity tb_decoder_2to4 is
end tb_decoder_2to4;

architecture sim of tb_decoder_2to4 is
    signal En : STD_LOGIC := '0';
    signal Sel : STD_LOGIC_VECTOR(1 downto 0) := "00";
    signal Y   : STD_LOGIC_VECTOR(3 downto 0);
begin
    uut: entity work.decoder_2to4 port map (En=>En, Sel=>Sel, Y=>Y);
    
    stim_process: process
    begin
        En <= '0'; Sel <= "00"; wait for 10 ns;
        En <= '1'; Sel <= "00"; wait for 10 ns;
        En <= '1'; Sel <= "01"; wait for 10 ns;
        En <= '1'; Sel <= "10"; wait for 10 ns;
        En <= '1'; Sel <= "11"; wait for 10 ns;
        wait;
    end process;
end sim;`
      }
    ],
    postLab: [
      {
        question: "What is the difference between a decoder and a demultiplexer?",
        answer: "A decoder activates an output based on address inputs, whereas a demux routes a single data input to one of multiple outputs."
      }
    ],
    vivaQuestions: [
      { question: "What is a priority encoder?", answer: "An encoder where the highest priority input takes precedence when multiple inputs are active." }
    ]
  },
  {
    id: 6,
    title: "Lab 6: Multiplexer and De-Multiplexer Circuits",
    subtitle: "4-to-1 Mux, 1-to-4 Demux, and Structural Mux Functions",
    objectives: [
      "Design 4-to-1 Multiplexer using selected signal assignments.",
      "Design 1-to-4 Demultiplexer using selected signal assignments."
    ],
    theory: "Multiplexers select one of several input lines and route it to a single output based on select lines.",
    experiments: [
      {
        title: "1. 4-to-1 Multiplexer",
        description: "Selected signal assignment implementation.",
        booleanExpr: "Y = S'0S'1·D0 + S'0S1·D1 + S0S'1·D2 + S0S1·D3",
        truthTable: {
          inputs: ["Sel1", "Sel0"],
          outputs: ["Y (Selected D)"],
          rows: [
            { in: ["0", "0"], out: ["D0"] },
            { in: ["0", "1"], out: ["D1"] },
            { in: ["1", "0"], out: ["D2"] },
            { in: ["1", "1"], out: ["D3"] }
          ]
        },
        codeEntity: `library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity mux_4to1 is
    Port ( D   : in STD_LOGIC_VECTOR(3 downto 0);
           Sel : in STD_LOGIC_VECTOR(1 downto 0);
           Y   : out STD_LOGIC);
end mux_4to1;`,
        codeArchitecture: `architecture selected of mux_4to1 is
begin
    with Sel select
        Y <= D(0) when "00",
             D(1) when "01",
             D(2) when "10",
             D(3) when "11",
             '0'  when others;
end selected;`,
        testbench: `library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity tb_mux_4to1 is
end tb_mux_4to1;

architecture sim of tb_mux_4to1 is
    signal D   : STD_LOGIC_VECTOR(3 downto 0) := "1010";
    signal Sel : STD_LOGIC_VECTOR(1 downto 0) := "00";
    signal Y   : STD_LOGIC;
begin
    uut: entity work.mux_4to1 port map (D=>D, Sel=>Sel, Y=>Y);
    
    stim_process: process
    begin
        Sel <= "00"; wait for 10 ns;
        Sel <= "01"; wait for 10 ns;
        Sel <= "10"; wait for 10 ns;
        Sel <= "11"; wait for 10 ns;
        wait;
    end process;
end sim;`
      }
    ],
    postLab: [
      {
        question: "How can an 8-to-1 multiplexer be implemented using two 4-to-1 multiplexers?",
        answer: "By cascading two 4-to-1 muxes with a 2-to-1 mux controlled by the MSB select line."
      }
    ],
    vivaQuestions: [
      { question: "What is a multiplexer?", answer: "A combinational circuit that selects binary information from one of many input lines and directs it to a single output line." }
    ]
  }
];
