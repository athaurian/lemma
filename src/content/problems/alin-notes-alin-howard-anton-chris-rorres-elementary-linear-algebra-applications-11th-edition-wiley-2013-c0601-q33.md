---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q33"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.11 (Computed Tomography)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex1011"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "linear-systems"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 637 / book p. 623)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 1(a)"
    id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q31"
has_diagram: false
---

## Problem

(a) Show directly that the points of the limit cycle in Example 1,
$$\mathbf{x}_1^* = \left(\frac{12}{11}, \frac{10}{11}\right), \quad \mathbf{x}_2^* = \left(\frac{46}{55}, \frac{78}{55}\right), \quad \mathbf{x}_3^* = \left(\frac{31}{22}, \frac{27}{22}\right),$$
form a triangle whose vertices lie on the lines $L_1$, $L_2$, and $L_3$ and whose sides are perpendicular to these lines (Figure 10.11.9c).

(b) Using the equations derived in Exercise 1(a), show that if $\mathbf{x}_0^{(1)} = \mathbf{x}_3^* = \left(\frac{31}{22}, \frac{27}{22}\right)$, then
$$\mathbf{x}_1^{(1)} = \mathbf{x}_1^* = \left(\frac{12}{11}, \frac{10}{11}\right), \quad \mathbf{x}_2^{(1)} = \mathbf{x}_2^* = \left(\frac{46}{55}, \frac{78}{55}\right), \quad \mathbf{x}_3^{(1)} = \mathbf{x}_3^* = \left(\frac{31}{22}, \frac{27}{22}\right).$$
[Note: Either part of this exercise shows that successive orthogonal projections of any point on the limit cycle will move around the limit cycle indefinitely.]

## Hint

The lines are $L_1: x_1 + x_2 = 2$, $L_2: x_1 - 2x_2 = -2$, $L_3: 3x_1 - x_2 = 3$. For part (a) substitute each vertex into its line, and check that each side is a scalar multiple of the coefficient vector $a_k$ of the line it is perpendicular to. For part (b) plug $\mathbf{x}_0 = \mathbf{x}_3^*$ into the formulas of Exercise 1(a).

## Solution

**(a)** Check the vertices on the lines:
$$\mathbf{x}_1^*: \frac{12}{11} + \frac{10}{11} = \frac{22}{11} = 2 \quad (L_1), \qquad \mathbf{x}_2^*: \frac{46}{55} - 2\cdot\frac{78}{55} = \frac{46 - 156}{55} = -2 \quad (L_2), \qquad \mathbf{x}_3^*: 3\cdot\frac{31}{22} - \frac{27}{22} = \frac{93 - 27}{22} = 3 \quad (L_3).$$
Now the sides, compared with the normal vectors $a_1 = (1,1)$, $a_2 = (1,-2)$, $a_3 = (3,-1)$:
$$\mathbf{x}_2^* - \mathbf{x}_1^* = \left(-\frac{14}{55}, \frac{28}{55}\right) = -\frac{14}{55}(1, -2) \parallel a_2,$$
$$\mathbf{x}_3^* - \mathbf{x}_2^* = \left(\frac{63}{110}, -\frac{21}{110}\right) = \frac{21}{110}(3, -1) \parallel a_3,$$
$$\mathbf{x}_1^* - \mathbf{x}_3^* = \left(-\frac{7}{22}, -\frac{7}{22}\right) = -\frac{7}{22}(1, 1) \parallel a_1.$$
Each side is parallel to the normal of one line, hence perpendicular to that line: the side joining $\mathbf{x}_1^*$ and $\mathbf{x}_2^*$ is perpendicular to $L_2$, the side joining $\mathbf{x}_2^*$ and $\mathbf{x}_3^*$ is perpendicular to $L_3$, and the side joining $\mathbf{x}_3^*$ and $\mathbf{x}_1^*$ is perpendicular to $L_1$. So the three points form a triangle with vertices on $L_1$, $L_2$, $L_3$ and sides perpendicular to them.

**(b)** Start from $\mathbf{x}_0^{(1)} = (31/22, 27/22)$ in the formulas of Exercise 1(a):
$$x_{11}^{(1)} = \frac{1}{2}\left[2 + \frac{31}{22} - \frac{27}{22}\right] = \frac{1}{2}\cdot\frac{48}{22} = \frac{12}{11}, \qquad x_{12}^{(1)} = \frac{1}{2}\left[2 - \frac{31}{22} + \frac{27}{22}\right] = \frac{1}{2}\cdot\frac{40}{22} = \frac{10}{11}.$$
Next,
$$x_{21}^{(1)} = \frac{1}{5}\left[-2 + 4\cdot\frac{12}{11} + 2\cdot\frac{10}{11}\right] = \frac{1}{5}\cdot\frac{46}{11} = \frac{46}{55}, \qquad x_{22}^{(1)} = \frac{1}{5}\left[4 + 2\cdot\frac{12}{11} + \frac{10}{11}\right] = \frac{1}{5}\cdot\frac{78}{11} = \frac{78}{55}.$$
Finally,
$$x_{31}^{(1)} = \frac{1}{10}\left[9 + \frac{46}{55} + 3\cdot\frac{78}{55}\right] = \frac{1}{10}\cdot\frac{775}{55} = \frac{31}{22}, \qquad x_{32}^{(1)} = \frac{1}{10}\left[-3 + 3\cdot\frac{46}{55} + 9\cdot\frac{78}{55}\right] = \frac{1}{10}\cdot\frac{675}{55} = \frac{27}{22}.$$
So one full cycle maps $\mathbf{x}_3^*$ to itself through $\mathbf{x}_1^*$ and $\mathbf{x}_2^*$, and any point on the limit cycle keeps circulating around it.
