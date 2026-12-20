---
id: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q08"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Ch 12 Derivatives for Functions of Two Vars"
paper_slug: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars"
question_number: 8
question_label: "Example 2 (Section 12.3)"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/6. Fungsi Peubah Banyak/05-Ch 12 Derivatives for Functions of Two Vars.pdf (p. 28)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Show that the function $f$ defined by

$$f(x,y) = \frac{x^2 - y^2}{x^2 + y^2}$$

has no limit at the origin (Figure 3).

## Hint

A limit exists only if every path of approach gives the same value. Compare the $x$-axis with the $y$-axis.

## Solution

The function is defined everywhere in the $xy$-plane except at the origin. At all points on the $x$-axis different from the origin, $y = 0$ and

$$f(x,0) = \frac{x^2 - 0}{x^2 + 0} = 1, \qquad \lim_{(x,0)\to(0,0)} f(x,0) = 1.$$

Similarly, on the $y$-axis, $x = 0$ and

$$f(0,y) = \frac{0 - y^2}{0 + y^2} = -1, \qquad \lim_{(0,y)\to(0,0)} f(0,y) = -1.$$

More generally, along the line $y = mx$,

$$f(x,mx) = \frac{x^2 - m^2x^2}{x^2 + m^2x^2} = \frac{1 - m^2}{1 + m^2},$$

which depends on $m$. We get different values depending on how $(x,y) \to (0,0)$. In fact, there are points arbitrarily close to $(0,0)$ at which the value of $f$ is $1$ and other points equally close at which the value is $-1$. Therefore the limit cannot exist at $(0,0)$.
