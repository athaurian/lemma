---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q404"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 51
question_label: "51"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q404.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
---

## Problem

Find the length of the curve given parametrically by $x = e^t \sin t$, $y = e^t \cos t$, $0 \le t \le \pi$.

## Hint

Use the parametric arc length formula $L = \int_a^b \sqrt{(dx/dt)^2 + (dy/dt)^2}\,dt$ and simplify the sum of squares.

## Solution

Differentiate:
$$\frac{dx}{dt} = e^t\sin t + e^t\cos t = e^t(\sin t + \cos t),$$
$$\frac{dy}{dt} = e^t\cos t - e^t\sin t = e^t(\cos t - \sin t).$$
Then
$$\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2 = e^{2t}\left[(\sin t + \cos t)^2 + (\cos t - \sin t)^2\right] = e^{2t}(2) = 2e^{2t}.$$
Hence
$$L = \int_0^\pi \sqrt{2e^{2t}}\,dt = \sqrt{2}\int_0^\pi e^t\,dt = \sqrt{2}\left(e^\pi - 1\right) \approx 31.3117.$$

$$\boxed{L = \sqrt{2}\left(e^\pi - 1\right)}$$

