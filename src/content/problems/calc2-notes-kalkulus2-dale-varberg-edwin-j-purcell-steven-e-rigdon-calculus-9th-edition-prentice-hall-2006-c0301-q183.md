---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q183"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Chapter Review (Concepts Test)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-ct"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "false"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 331)"
rubric_files: []
has_diagram: false
---

## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

To calculate the volume of the solid obtained by revolving the region bounded by $y = -x^2 + x$ and $y = 0$ about the y-axis, one should use the method of washers in preference to the method of shells.

## Hint

When the axis of revolution is vertical, a vertical slice is parallel to the axis, which is exactly the shell setup.

## Solution

The region is $0 \le x \le 1$ with $0 \le y \le x - x^2$, revolved about the y-axis.

With shells, a vertical slice at $x$ has radius $x$ and height $x - x^2$, so

$$V = 2\pi \int_0^1 x(x - x^2)\, dx = 2\pi\left(\frac{1}{3} - \frac{1}{4}\right) = \frac{\pi}{6}.$$

With washers, one must solve $y = x - x^2$ for $x$, getting the two branches $x = \frac{1 \pm \sqrt{1 - 4y}}{2}$, and integrate the difference of their squares from $y = 0$ to $y = 1/4$:

$$V = \pi \int_0^{1/4} \left[ \left(\frac{1 + \sqrt{1 - 4y}}{2}\right)^2 - \left(\frac{1 - \sqrt{1 - 4y}}{2}\right)^2 \right] dy = \pi \int_0^{1/4} \sqrt{1 - 4y}\, dy = \frac{\pi}{6}.$$

Both methods give $\pi/6$, but the washer setup requires the inverse branches and a split at the vertex, so shells is the better choice. The assertion reverses this preference.

$$\boxed{\text{False}}$$
