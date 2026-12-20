const questions = [
  {
    question: "Thermodynamically, two polymers with enthalpy of mixing (ΔH) and entropy of mixing (ΔS) form a miscible blend at temperature T when: [2014]",
    options: [
      "ΔH/ΔS = 0.5T",
      "ΔH/ΔS = T",
      "ΔH/ΔS = 1.5T",
      "ΔH/ΔS = 2T"
    ],
    answer: 0,
    type: "MCQ",
    marks: 1,
    explanation: "For a miscible blend, ΔGm = ΔHm - TΔSm < 0. Therefore, ΔHm/ΔSm < T. Among the given options, 0.5T satisfies the condition. Topic: Thermodynamics of polymer blends and miscibility."
  },
  {
    question: "Polyethylene and polypropylene form an immiscible blend mainly due to: [2015]",
    options: [
      "Entropy factor",
      "Enthalpy factor",
      "Crystallinity",
      "Solubility"
    ],
    answer: 1,
    type: "MCQ",
    marks: 1,
    explanation: "PE and PP have unfavourable interactions when mixed. The enthalpy contribution to Gibbs free energy of mixing is positive. Since polymer chains have high molecular weights, their entropy of mixing is relatively low. Consequently, mixing is thermodynamically unfavourable."
  },
  {
    question: "Binary polymer blends of polypropylene and polyamide 6 are immiscible. From a thermodynamic viewpoint, this is due to: [2021]",
    options: [
      "Low enthalpy of mixing",
      "High entropy of mixing",
      "High enthalpy of mixing",
      "Low entropy of mixing"
    ],
    answer: 3,
    type: "MCQ",
    marks: 1,
    explanation: "Polymer molecules are very large, and the number of possible configurations when two polymers are mixed is relatively small. Therefore, entropy of mixing is low. The low entropy contribution makes it difficult for polymer blends to achieve thermodynamic miscibility. This question tests entropy, whereas the 2015 question tests enthalpy."
  },
  {
    question: "The compound used as a reactive diluent in unsaturated polyester resins is: [2015]",
    options: [
      "Benzene",
      "Cresol",
      "Styrene",
      "Adipic acid"
    ],
    answer: 2,
    type: "MCQ",
    marks: 1,
    explanation: "Styrene is used as a reactive diluent in unsaturated polyester resin. It reduces resin viscosity, helps processing and impregnation of reinforcing fibres, participates in crosslinking during curing, and forms a thermoset network."
  },
  {
    question: "Weather resistance of high-impact polystyrene (HIPS) can be improved by blending polystyrene with: [2022]",
    options: [
      "Styrene butadiene rubber",
      "Natural rubber",
      "Ethylene propylene rubber",
      "Nitrile rubber"
    ],
    answer: 2,
    type: "MCQ",
    marks: 1,
    explanation: "Ethylene propylene rubber has excellent weathering, ozone and UV resistance compared with conventional unsaturated rubbers. Blending with it can improve environmental resistance."
  },
  {
    question: "In natural rubber compounding, a peptizer is added: [2014]",
    options: [
      "At the beginning of the compounding cycle",
      "After the addition of filler",
      "At the end of the compounding cycle",
      "After the addition of antioxidant"
    ],
    answer: 0,
    type: "MCQ",
    marks: 1,
    explanation: "A peptizer is added during the initial stage of rubber mastication. Its function is to reduce the molecular weight of natural rubber through controlled chain scission, reducing viscosity and improving processability. Adding it early helps facilitate mastication."
  },
  {
    question: "In natural rubber compounding, a peptizer is added: [2014]",
    options: [
      "At the beginning of the compounding cycle",
      "After the addition of filler",
      "At the end of the compounding cycle",
      "After the addition of antioxidant"
    ],
    answer: 0,
    type: "MCQ",
    marks: 1,
    explanation: "A peptizer is added during the initial stage of rubber mastication. Its function is to reduce the molecular weight of natural rubber through controlled chain scission, reducing viscosity and improving processability. Adding it early helps facilitate mastication."
  },
  {
    question: "The order of limiting oxygen index (LOI) for the following polymers is: (PP = Polypropylene; PTFE = Polytetrafluoroethylene; PVC = Polyvinyl chloride)",
    options: [
      "PP < PTFE < Nylon 6 < PVC",
      "PP < PVC < Nylon 6 < PTFE",
      "PP < Nylon 6 < PVC < PTFE",
      "PP < Nylon 6 < PTFE < PVC"
    ],
    answer: 2,
    type: "MCQ",
    marks: 1,
    explanation: "Limiting Oxygen Index is the minimum oxygen concentration in an oxygen-nitrogen atmosphere required to sustain combustion. Higher LOI indicates better resistance to burning. Approximate values: PP 17–18%, Nylon 6 20–23%, PVC 40–45%, PTFE 95% or higher. Therefore, PP < Nylon 6 < PVC < PTFE."
  },
  {
    question: "A rubber compound is made by mixing functional additives with the rubber using: [2010]",
    options: [
      "Two-roll mill",
      "Compression molding machine",
      "Three-roll calender",
      "Thermoforming machine"
    ],
    answer: 0,
    type: "MCQ",
    marks: 1,
    explanation: "A two-roll mill is commonly used for rubber compounding. It consists of two horizontal rollers rotating at different speeds. Rubber passes through the nip, where shear forces help incorporate fillers, accelerators, vulcanizing agents and other additives. Compression moulding is used for shaping and curing rubber compounds; a three-roll calender produces sheets and films."
  },
  {
    question: "Match the following compounding ingredients in plastic technology with their respective functions: [2012]\n\nIngredients:\nP. Tricresyl phosphate\nQ. Calcium carbonate\nR. Azodicarbonamide\nS. o-Hydroxybenzophenone\n\nFunctions:\n1. Filler\n2. UV stabilizer\n3. Plasticizer\n4. Blowing agent",
    options: [
      "P-3, Q-1, R-4, S-2",
      "P-1, Q-4, R-3, S-2",
      "P-4, Q-1, R-2, S-3",
      "P-3, Q-4, R-1, S-2"
    ],
    answer: 0,
    type: "MCQ",
    marks: 1,
    explanation: "Tricresyl phosphate – Plasticizer. Calcium carbonate – Filler. Azodicarbonamide – Blowing agent. o-Hydroxybenzophenone – UV stabilizer."
  },
  {
    question: "Match the following additives for plastics with their respective functions: [2014]\n\nAdditives:\nP. Dilauryl thiodipropionate\nQ. Graphite\nR. Antimony trioxide\nS. Carbon fibre\n\nFunctions:\n1. Solid layer lubricant\n2. Flame retardant\n3. Reinforcement\n4. Antioxidant",
    options: [
      "P-4, Q-1, R-2, S-3",
      "P-1, Q-4, R-2, S-3",
      "P-4, Q-1, R-3, S-2",
      "P-1, Q-4, R-3, S-2"
    ],
    answer: 0,
    type: "MCQ",
    marks: 2,
    explanation: "Dilauryl thiodipropionate – Antioxidant. Graphite – Solid lubricant. Antimony trioxide – Flame retardant synergist. Carbon fibre – Reinforcement."
  },
  {
    question: "Match the following additives with their respective functions: [2018]\n\nAdditives:\nP. Flame retardant\nQ. UV absorber\nR. Blowing agent\nS. Antioxidant\n\nFunctions:\n1. 4-Methyl-2,6-di-tert-butyl phenol\n2. Azodicarbonamide\n3. Phenyl salicylate\n4. Aluminium trihydrate",
    options: [
      "P-4, Q-1, R-2, S-3",
      "P-4, Q-3, R-2, S-1",
      "P-3, Q-4, R-2, S-1",
      "P-2, Q-4, R-1, S-3"
    ],
    answer: 1,
    type: "MCQ",
    marks: 2,
    explanation: "Aluminium trihydrate – Flame retardant. Phenyl salicylate – UV absorber. Azodicarbonamide – Blowing agent. 4-Methyl-2,6-di-tert-butyl phenol – Antioxidant."
  },
  {
    question: "Match the following rubber additives with their functions: [2019]\n\nAdditives:\nP. Tetramethyl thiuram disulfide\nQ. Xylyl mercaptan\nR. Sulfur\nS. Microcrystalline wax\n\nFunctions:\n1. Peptizer\n2. Antiozonant\n3. Accelerator\n4. Crosslinking agent",
    options: [
      "P-4, Q-1, R-3, S-2",
      "P-3, Q-1, R-4, S-2",
      "P-3, Q-2, R-4, S-1",
      "P-4, Q-2, R-3, S-1"
    ],
    answer: 1,
    type: "MCQ",
    marks: 2,
    explanation: "Tetramethyl thiuram disulfide (TMTD) – Accelerator. Xylyl mercaptan – Peptizer. Sulfur – Crosslinking agent. Microcrystalline wax – Antiozonant (protective wax)."
  },
  {
    question: "Match the following additives with their respective functions: [2022]\n\nAdditives:\nP. p-Phenylenediamine\nQ. Trixylyl phosphate\nR. Polybutadiene rubber\nS. Talc\n\nFunctions:\n1. Flame retardant\n2. Impact modifier\n3. Nucleating agent\n4. Antiozonant",
    options: [
      "P-4, Q-2, R-1, S-3",
      "P-3, Q-1, R-2, S-4",
      "P-4, Q-1, R-3, S-2",
      "P-4, Q-1, R-2, S-3"
    ],
    answer: 3,
    type: "MCQ",
    marks: 2,
    explanation: "p-Phenylenediamine – Antiozonant. Trixylyl phosphate – Flame retardant. Polybutadiene rubber – Impact modifier. Talc – Nucleating agent."
  },
  {
    question: "Match the following compounding ingredients in plastic technology with their respective functions: [2012]\n\nIngredients:\nP. Tricresyl phosphate\nQ. Calcium carbonate\nR. Azodicarbonamide\nS. o-Hydroxybenzophenone\n\nFunctions:\n1. Filler\n2. UV stabilizer\n3. Plasticizer\n4. Blowing agent",
    options: [
      "P-3, Q-1, R-4, S-2",
      "P-1, Q-4, R-3, S-2",
      "P-4, Q-1, R-2, S-3",
      "P-3, Q-4, R-1, S-2"
    ],
    answer: 0,
    type: "MCQ",
    marks: 2,
    explanation: "Tricresyl phosphate – Plasticizer. Calcium carbonate – Filler. Azodicarbonamide – Blowing agent. o-Hydroxybenzophenone – UV stabilizer."
  },
  {
    question: "Match the following additives for plastics with their respective functions: [2014]\n\nAdditives:\nP. Dilauryl thiodipropionate\nQ. Graphite\nR. Antimony trioxide\nS. Carbon fibre\n\nFunctions:\n1. Solid layer lubricant\n2. Flame retardant\n3. Reinforcement\n4. Antioxidant",
    options: [
      "P-4, Q-1, R-2, S-3",
      "P-1, Q-4, R-2, S-3",
      "P-4, Q-1, R-3, S-2",
      "P-1, Q-4, R-3, S-2"
    ],
    answer: 0,
    type: "MCQ",
    marks: 2,
    explanation: "Dilauryl thiodipropionate – Antioxidant. Graphite – Solid lubricant. Antimony trioxide – Flame retardant synergist. Carbon fibre – Reinforcement."
  },
  {
    question: "Match the following rubber additives with their functions: [2019]\n\nAdditives:\nP. Tetramethyl thiuram disulfide\nQ. Xylyl mercaptan\nR. Sulfur\nS. Microcrystalline wax\n\nFunctions:\n1. Peptizer\n2. Antiozonant\n3. Accelerator\n4. Cross-linking agent",
    options: [
      "P-4, Q-1, R-3, S-2",
      "P-3, Q-1, R-4, S-2",
      "P-3, Q-2, R-4, S-1",
      "P-4, Q-2, R-3, S-1"
    ],
    answer: 1,
    type: "MCQ",
    marks: 2,
    explanation: "Tetramethyl thiuram disulfide (TMTD) – Accelerator. Xylyl mercaptan – Peptizer. Sulfur – Crosslinking agent. Microcrystalline wax – Antiozonant (protective wax)."
  },
  {
    question: "Match the following plastic additives to their functions:\n\nAdditives:\nP. Molybdenum disulfide\nQ. Glycerol monostearate\nR. Tribasic lead sulphate\nS. 2-Hydroxybenzophenone\n\nFunctions:\n1. Heat stabilizer\n2. UV absorber\n3. Antistatic agent\n4. Solid layer lubricant",
    options: [
      "P-3, Q-1, R-2, S-4",
      "P-3, Q-4, R-1, S-2",
      "P-4, Q-3, R-2, S-1",
      "P-4, Q-3, R-1, S-2"
    ],
    answer: 3,
    type: "MCQ",
    marks: 2,
    explanation: "Molybdenum disulfide – Solid lubricant. Glycerol monostearate – Antistatic agent. Tribasic lead sulphate – PVC heat stabilizer. 2-Hydroxybenzophenone – UV absorber."
  },
  {
    question: "Match the additive to its function:\n\nAdditives:\nP. Tritolyl phosphate\nQ. Triethoxy vinyl silane\nR. Azoisobutyronitrile\nS. 4-Methyl-2,6-di-tert-butyl phenol\n\nFunctions:\n1. Coupling agent\n2. Antioxidant\n3. Plasticizer\n4. Blowing agent",
    options: [
      "P-3, Q-2, R-1, S-4",
      "P-3, Q-1, R-4, S-2",
      "P-4, Q-1, R-3, S-2",
      "P-1, Q-2, R-4, S-3"
    ],
    answer: 1,
    type: "MCQ",
    marks: 2,
    explanation: "Tritolyl phosphate – Plasticizer. Triethoxy vinyl silane – Coupling agent. Azoisobutyronitrile (AIBN) – Blowing agent in this matching question. 4-Methyl-2,6-di-tert-butyl phenol – Antioxidant."
  },
  {
    question: "Match the polymer processing operation with respect to its typical range of shear rate:\n\nProcessing operations:\nP. Compression moulding\nQ. Extrusion\nR. Calendering\nS. Injection moulding\n\nShear-rate ranges:\n1. 1000–10000 s⁻¹\n2. 100–1000 s⁻¹\n3. 1–10 s⁻¹\n4. 10–100 s⁻¹",
    options: [
      "P-3, Q-4, R-2, S-1",
      "P-1, Q-3, R-2, S-4",
      "P-2, Q-4, R-3, S-1",
      "P-3, Q-2, R-1, S-4"
    ],
    answer: 0,
    type: "MCQ",
    marks: 2,
    explanation: "Compression moulding – 1–10 s⁻¹. Extrusion – 10–100 s⁻¹. Calendering – 100–1000 s⁻¹. Injection moulding – 1000–10000 s⁻¹. Shear rate influences melt viscosity, flow behaviour and processing conditions."
  },
  {
    question: "Calculate the weight of graphite fibre (density = 1800 kg/m³) that should be added to 1.00 kg of vinyl ester resin (density = 1250 kg/m³) to produce a composite with a density of 1600 kg/m³: [2016]",
    options: [],
    answer: 2.52,
    answerUnit: "kg",
    type: "NAT",
    marks: 2,
    explanation: "Let the mass of graphite fibre be x kg. Composite density = Total mass / Total volume. Therefore, 1600 = (1 + x) / (1/1250 + x/1800). Solving: 1600(1/1250 + x/1800) = 1 + x; 1.28 + 0.8889x = 1 + x; 0.28 = 0.1111x; x = 2.52 kg."
  },
  {
    question: "Which option(s) correctly match(es) the class of additives used during polymer compounding with the corresponding chemicals?\n\nClasses:\nP. Antioxidant\nQ. Flame retardant\nR. Plasticizer\nS. Colorant\n\nChemicals:\n1. Phthalocyanine\n2. Di(2-ethylhexyl) phthalate\n3. Tricresyl phosphate\n4. Phenyl β-naphthyl amine",
    options: [
      "P-4; Q-3; R-2; S-1",
      "P-4; Q-3; R-3; S-1",
      "P-1; Q-2; R-4; S-2",
      "P-2; Q-3; R-1; S-2"
    ],
    answer: 0,
    type: "MCQ",
    marks: 2,
    explanation: "Phenyl β-naphthyl amine – Antioxidant. Tricresyl phosphate – Flame retardant. Di(2-ethylhexyl) phthalate (DEHP) – Plasticizer. Phthalocyanine – Colorant."
  },
  {
    question: "A composite material contains 30% by volume of uniaxially aligned glass fibres in a matrix of alkyd resin. The tensile moduli of glass fibre and alkyd resin are 76 GPa and 3 GPa, respectively. If a tensile stress of 100 MPa is applied parallel to the fibres, calculate the percentage longitudinal strain: [2016]",
    options: [],
    answer: 0.402,
    answerUnit: "%",
    type: "NAT",
    marks: 2,
    explanation: "For a unidirectional fibre-reinforced composite under longitudinal loading, use the rule of mixtures: Ec = VfEf + VmEm. Given Vf = 0.3, Vm = 0.7, Ef = 76 GPa and Em = 3 GPa. Ec = 0.3(76) + 0.7(3) = 24.9 GPa. Strain = Stress / Modulus = 100/24900 = 0.004016. Percentage strain = 0.4016%, approximately 0.402%."
  }
];
