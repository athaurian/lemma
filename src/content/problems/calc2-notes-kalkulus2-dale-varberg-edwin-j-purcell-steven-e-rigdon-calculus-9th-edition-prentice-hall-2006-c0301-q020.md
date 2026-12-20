---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q020"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.3, Problem Set 5.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps53"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q020.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 302)"
rubric_files: []
has_diagram: false
---

## Problem

Set up the integral (using shells) for the volume of the torus obtained by revolving the region inside the circle $x^2 + y^2 = a^2$ about the line $x = b$, where $b > a$. Then evaluate this integral. Hint: As you simplify, it may help to think of part of this integral as an area.

## Hint

A vertical slice at $x$ has height $2\sqrt{a^2 - x^2}$ and lies $b - x$ units from the line $x = b$. Split the resulting integral into an even part and an odd part.

## Solution

The region inside the circle is $-a \le x \le a$ with $-\sqrt{a^2 - x^2} \le y \le \sqrt{a^2 - x^2}$. A vertical slice at $x$ has height $2\sqrt{a^2 - x^2}$ and shell radius $b - x$, so
$$V = 2\pi\int_{-a}^{a}(b - x) \cdot 2\sqrt{a^2 - x^2}\,dx = 4\pi b\int_{-a}^{a}\sqrt{a^2 - x^2}\,dx - 4\pi\int_{-a}^{a} x\sqrt{a^2 - x^2}\,dx.$$

The integral $\int_{-a}^{a}\sqrt{a^2 - x^2}\,dx$ is the area of the upper half of the disk of radius $a$, which equals $\frac{\pi a^2}{2}$. The second integral is zero because $x\sqrt{a^2 - x^2}$ is an odd function.

Therefore
$$V = 4\pi b \cdot \frac{\pi a^2}{2} = \boxed{2\pi^2 a^2 b}.$$

This agrees with the theorem of Pappus, since the area is $\pi a^2$ and the centroid travels $2\pi b$.
