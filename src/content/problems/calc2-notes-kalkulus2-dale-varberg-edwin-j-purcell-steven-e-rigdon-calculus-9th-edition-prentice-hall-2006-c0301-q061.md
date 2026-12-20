---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q061"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.4, Problem Set 5.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps54"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q061.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 310)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The book prints a GC (graphing calculator) badge next to the number."
---

## Problem

Find the lengths of each of the curves in Problem 35. You will first have to set up the appropriate integral and then use a computer to evaluate it.

## Hint

For each curve use $L = \int \sqrt{(dx/dt)^2 + (dy/dt)^2}\,dt$ over the stated interval, then evaluate numerically.

## Solution

The curves are those of Problem 35.

(a) $x = 3\cos t$, $y = 3\sin t$, $0 \le t \le 2\pi$: the speed is 3, so $L = \int_0^{2\pi} 3\,dt = 6\pi \approx 18.850$.

(b) $x = 3\cos t$, $y = \sin t$, $0 \le t \le 2\pi$: $L = \int_0^{2\pi}\sqrt{9\sin^2 t + \cos^2 t}\,dt \approx 13.365$.

(c) $x = t\cos t$, $y = t\sin t$, $0 \le t \le 6\pi$: since $x' = \cos t - t\sin t$ and $y' = \sin t + t\cos t$, $x'^2 + y'^2 = 1 + t^2$ and
$$L = \int_0^{6\pi}\sqrt{1+t^2}\,dt = \frac{1}{2}\left[6\pi\sqrt{1+36\pi^2} + \ln\left(6\pi + \sqrt{1+36\pi^2}\right)\right] \approx 179.718.$$

(d) $x = \cos t$, $y = \sin 2t$, $0 \le t \le 2\pi$: $L = \int_0^{2\pi}\sqrt{\sin^2 t + 4\cos^2 2t}\,dt \approx 9.429$.

(e) $x = \cos 3t$, $y = \sin 2t$, $0 \le t \le 2\pi$: $L = \int_0^{2\pi}\sqrt{9\sin^2 3t + 4\cos^2 2t}\,dt \approx 15.289$.

(f) $x = \cos t$, $y = \sin \pi t$, $0 \le t \le 40$: $L = \int_0^{40}\sqrt{\sin^2 t + \pi^2\cos^2 \pi t}\,dt \approx 85.521$.

\boxed{\text{(a) } 6\pi \qquad \text{(b) } 13.365 \qquad \text{(c) } 179.718 \qquad \text{(d) } 9.429 \qquad \text{(e) } 15.289 \qquad \text{(f) } 85.521}
