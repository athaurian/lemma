---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.9 (Applications of Linear Systems)"
paper_slug: "alin-anton-11e-es19"
question_number: 0
question_label: "T4"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q21.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 109)"
rubric_files: []
has_diagram: true
diagram_fallback: true
---
## Problem

T4. Determine the currents in the accompanying circuit.

![Circuit with a 20 V source and 3 ohm resistor on top, a 470 ohm middle branch, and a 12 V source with a 2 ohm resistor at the bottom, labeled I1, I2 and I3](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q21-fig1-fallback.png)

## Hint

The three horizontal branches share the same two nodes, so assign one node voltage and use Kirchhoff's current law.

## Solution

Let the left node have voltage $V$ and the right node $0$. In the top branch the current $I_2$ is drawn from right to left, in the middle branch $I_3$ from left to right, and in the bottom branch $I_1$ from right to left. Going from left to right through each branch:

$$\begin{aligned} \text{top (20 V, 3 }\Omega\text{): } & -20 + 3I_2 = -V \\ \text{middle (470 }\Omega\text{): } & -470I_3 = -V \\ \text{bottom (12 V, 2 }\Omega\text{): } & -12 + 2I_1 = -V \end{aligned}$$

So

$$I_2 = \frac{20 - V}{3}, \qquad I_3 = \frac{V}{470}, \qquad I_1 = \frac{12 - V}{2}.$$

Kirchhoff's current law at the left node, $I_3 = I_1 + I_2$, gives

$$\frac{V}{470} = \frac{12 - V}{2} + \frac{20 - V}{3}.$$

Multiplying by $1410$: $3V = 705(12 - V) + 470(20 - V) = 17860 - 1175V$, so $1178V = 17860$ and $V = \frac{470}{31}$. Therefore

$$I_1 = -\frac{49}{31}\text{ A} \approx -1.58\text{ A}, \qquad I_2 = \frac{50}{31}\text{ A} \approx 1.61\text{ A}, \qquad I_3 = \frac{1}{31}\text{ A} \approx 0.032\text{ A}.$$

The negative sign of $I_1$ means that current flows opposite to the arrow.
