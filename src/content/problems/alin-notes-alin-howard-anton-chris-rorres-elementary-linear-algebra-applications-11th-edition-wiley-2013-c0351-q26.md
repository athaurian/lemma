---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q26"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.5, Exercise Set 5.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es55"
question_number: 26
question_label: "T3"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q26.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 356 / book p. 342)"
rubric_files: []
has_diagram: false
---

## Problem

Physical traits are determined by the genes that an offspring receives from its parents. In the simplest case a trait in the offspring is determined by one pair of genes, one member of the pair inherited from the male parent and the other from the female parent. Typically, each gene in a pair can assume one of two forms, called alleles, denoted by $A$ and $a$. This leads to three possible pairings:
$$AA, \quad Aa, \quad aa$$
called genotypes (the pairs $Aa$ and $aA$ determine the same trait and hence are not distinguished from one another). It is shown in the study of heredity that if a parent of known genotype is crossed with a random parent of unknown genotype, then the offspring will have the genotype probabilities given in the following table, which can be viewed as a transition matrix for a Markov process:

| Genotype of Parent | AA | Aa | aa |
| --- | --- | --- | --- |
| Genotype of Offspring AA | 1/2 | 1/4 | 0 |
| Aa | 1/2 | 1/2 | 1/2 |
| aa | 0 | 1/4 | 1/2 |

Thus, for example, the offspring of a parent of genotype $AA$ that is crossed at random with a parent of unknown genotype will have a 50% chance of being $AA$, a 50% chance of being $Aa$, and no chance of being $aa$.

(a) Show that the transition matrix is regular.

(b) Find the steady-state vector, and discuss its physical interpretation.

## Hint

Square the matrix to show that a power is positive, then solve $(I - G)\mathbf{q} = \mathbf{0}$ with $q_1 + q_2 + q_3 = 1$.

## Solution

Let
$$G = \begin{bmatrix} 1/2 & 1/4 & 0 \\ 1/2 & 1/2 & 1/2 \\ 0 & 1/4 & 1/2 \end{bmatrix}.$$

(a) Since
$$G^2 = \begin{bmatrix} 3/8 & 1/4 & 1/8 \\ 1/2 & 1/2 & 1/2 \\ 1/8 & 1/4 & 3/8 \end{bmatrix}$$
has all entries positive, $G$ is regular.

(b) Solve $(I - G)\mathbf{q} = \mathbf{0}$:
$$\begin{bmatrix} 1/2 & -1/4 & 0 \\ -1/2 & 1/2 & -1/2 \\ 0 & -1/4 & 1/2 \end{bmatrix}\begin{bmatrix} q_1 \\ q_2 \\ q_3 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}.$$
The first row gives $q_2 = 2q_1$ and the third gives $q_2 = 2q_3$, so $q_3 = q_1$. With $q_1 + q_2 + q_3 = 1$,
$$4q_1 = 1 \implies \mathbf{q} = \begin{bmatrix} 1/4 \\ 1/2 \\ 1/4 \end{bmatrix}.$$
Physically, in the long run the genotype distribution is $25\%$ $AA$, $50\%$ $Aa$, and $25\%$ $aa$, whatever the initial distribution. This is the Hardy-Weinberg equilibrium: the allele frequencies are $A = 1/2$ and $a = 1/2$, and the genotype frequencies are the products $p_A^2 = 1/4$, $2p_Ap_a = 1/2$, and $p_a^2 = 1/4$.
