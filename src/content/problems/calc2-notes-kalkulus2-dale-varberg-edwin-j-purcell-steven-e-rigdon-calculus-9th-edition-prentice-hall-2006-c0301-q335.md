---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q335"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q335.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 345)"
rubric_files: []
has_diagram: false
---

## Problem

Find the volume $V$ of water in the conical tank of Figure 8 as a function of the height $h$. Then find the height $h$ as a function of volume $V$.

## Hint

Use similar triangles to express the radius of the water surface in terms of $h$, then integrate or use the cone volume formula.

## Solution

Figure 8 shows a conical tank $6$ ft high with top radius $4$ ft. At water height $h$ the surface is a disk whose radius $r$ satisfies, by similar triangles with the full cone,
$$\frac{r}{h} = \frac{4}{6}, \qquad r = \frac{2h}{3}.$$
The volume of the water cone is
$$V(h) = \frac{1}{3}\pi r^2 h = \frac{1}{3}\pi \cdot \frac{4h^2}{9} \cdot h = \frac{4\pi h^3}{27}.$$
Equivalently, $V(h) = \int_0^h \pi \left(\frac{2s}{3}\right)^2 ds = \frac{4\pi h^3}{27}$.

Solving $V = \frac{4\pi h^3}{27}$ for $h$:
$$h^3 = \frac{27V}{4\pi}, \qquad h = \sqrt[3]{\frac{27V}{4\pi}} = 3\sqrt[3]{\frac{V}{4\pi}}.$$
The tank is full at $h = 6$, where $V = 32\pi \approx 100.5$ ft$^3$.

$$\boxed{V(h) = \frac{4\pi h^3}{27}, \qquad h(V) = 3\sqrt[3]{\frac{V}{4\pi}} = \sqrt[3]{\frac{27V}{4\pi}}}$$
