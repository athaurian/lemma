---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q120"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.10 (Applications of Linear Systems)"
paper_slug: "alin-anton-12e-es110"
question_number: 0
question_label: "T4"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q120.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 124)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The figure is kept as a monochrome raster crop of the source page."
---

## Problem

T4. Determine the currents in the accompanying circuit.

![Circuit with a 20 V source and 3 ohm resistor on the top branch, a 470 ohm resistor on the middle branch, and a 12 V source and 2 ohm resistor on the bottom branch, with currents I1, I2 and I3 indicated](/diagrams/alin-notes-anton-elementary-linear-algebra-12th-c0101-q120-fig1-fallback.png)

## Hint

Assign the two junction voltages, apply Kirchhoff's current law at one junction, and read each branch current from Ohm's law.

## Solution

Let the left junction have voltage $V$ and the right junction $0$ V. Currents from left to right in the three branches:
$$I_{\text{top}} = \frac{V - 20}{3},\qquad I_{\text{mid}} = \frac{V}{470},\qquad I_{\text{bottom}} = \frac{V - 12}{2},$$
where the sources oppose the current in each branch (their positive terminals face the left junction).

Kirchhoff's current law at the left junction:
$$\frac{V - 20}{3} + \frac{V}{470} + \frac{V - 12}{2} = 0.$$
Multiplying by $1410$:
$$470(V - 20) + 3V + 705(V - 12) = 0 \quad\Longrightarrow\quad 1178V = 17860 \quad\Longrightarrow\quad V = \frac{8930}{589} \approx 15.161\ \text{V}.$$
Hence
$$I_3 = \frac{V}{470} = \frac{19}{589} \approx 0.032\ \text{A},$$
and the currents in the outer branches, in the directions of the drawn arrows ($I_2$ circulating in the top loop, $I_1$ in the bottom loop), are
$$I_2 = \frac{20 - V}{3} = \frac{950}{589} \approx 1.613\ \text{A},\qquad I_1 = \frac{12 - V}{2} = -\frac{931}{589} \approx -1.581\ \text{A}.$$
The negative sign of $I_1$ means its actual direction is opposite to the arrow drawn: the current in the lower loop flows the other way around.
