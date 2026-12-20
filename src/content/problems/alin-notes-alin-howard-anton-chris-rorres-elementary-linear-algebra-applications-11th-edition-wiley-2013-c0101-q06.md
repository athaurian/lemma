---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.9 (Applications of Linear Systems)"
paper_slug: "alin-anton-11e-es19"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 108)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The source figure is scanned line art, so the diagram is a monochrome raster crop of the original page (no TikZ source exists)."
---
## Problem

In Exercises 5-8, analyze the given electrical circuits by finding the unknown currents.

![Bridge circuit with a 6 ohm branch, a 4 ohm middle branch, a 2 ohm branch, a 2 V source and a 1 V source](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q06-fig1-fallback.png)

## Hint

Assign node voltages, with the bottom node at zero, and use the two voltage sources to eliminate two unknowns.

## Solution

Let the top, left, right and bottom nodes be $T$, $L$, $R$, $B$ and set $V_B = 0$. The $1$ V source has its positive terminal at $B$, so $V_L = -1$. The $2$ V source has its positive terminal at $T$, so $V_R = V_T - 2$.

The $6\Omega$, $4\Omega$ and $2\Omega$ branches carry $I_2$ from $T$ to $L$, $I_1$ from $B$ to $T$, and $I_3$ from $B$ to $R$. A supernode for $T$ and $R$ gives

$$\frac{V_T - V_L}{6} + \frac{V_T}{4} + \frac{V_R}{2} = 0.$$

Substituting $V_L = -1$ and $V_R = V_T - 2$:

$$\frac{V_T + 1}{6} + \frac{V_T}{4} + \frac{V_T - 2}{2} = 0 \quad \Longrightarrow \quad 11V_T = 10 \quad \Longrightarrow \quad V_T = \frac{10}{11}.$$

So $V_R = -\frac{12}{11}$. Hence

$$I_1 = \frac{V_B - V_T}{4} = -\frac{5}{22}\text{ A}, \qquad I_2 = \frac{V_T - V_L}{6} = \frac{7}{22}\text{ A}, \qquad I_3 = \frac{V_B - V_R}{2} = \frac{6}{11}\text{ A}.$$

$I_1$ is negative, so the current in the middle branch actually flows downward.
