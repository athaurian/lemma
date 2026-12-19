---
id: "dm2-slides-04-graf-part-2-q17"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 17
question_label: "Contoh"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-2-q17.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 41)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide lists three Euler paths and writes '...', so the solution enumerates all 16 Euler paths from a."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Identifikasi semua lintasan Euler dan sirkuit Euler yang dimulai dari vertex $a$ jika ada!

![Multigraf dengan lima verteks $a$ sampai $e$](/diagrams/dm2-slides-04-graf-part-2-q17-fig1.svg)

## Hint

Count the degrees first. An Euler path exists exactly when there are two odd vertices, and then it must start at one of them.

## Solution

The degrees are $\deg(a) = 3$, $\deg(b) = 3$, $\deg(c) = 2$, $\deg(d) = 4$, $\deg(e) = 2$. Exactly two vertices are odd, so an Euler path exists but an Euler circuit does not. Every Euler path starts at $a$ and ends at $b$.

There are 16 Euler paths starting at $a$:

$$\langle a,c,d,a,b,d,e,b \rangle, \langle a,c,d,a,b,e,d,b \rangle, \langle a,c,d,b,a,d,e,b \rangle, \langle a,c,d,b,e,d,a,b \rangle,$$
$$\langle a,c,d,e,b,a,d,b \rangle, \langle a,c,d,e,b,d,a,b \rangle, \langle a,d,c,a,b,d,e,b \rangle, \langle a,d,c,a,b,e,d,b \rangle,$$
$$\langle a,d,b,a,c,d,e,b \rangle, \langle a,d,b,e,d,c,a,b \rangle, \langle a,d,e,b,a,c,d,b \rangle, \langle a,d,e,b,d,c,a,b \rangle,$$
$$\langle a,b,d,c,a,d,e,b \rangle, \langle a,b,d,a,c,d,e,b \rangle, \langle a,b,e,d,c,a,d,b \rangle, \langle a,b,e,d,a,c,d,b \rangle.$$

The first three are the ones printed on the slide ($L_1$, $L_2$, $L_3$). Because the two odd vertices are the endpoints, no Euler circuit exists from $a$: **Sirkuit Euler dari a: tidak ada.**
