---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q160"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 54
question_label: "4.5 Exercise 54"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q160.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 259)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Household electric current can be modeled by the voltage $V = \hat V\sin(120\pi t+\phi)$, where $t$ is measured in seconds, $\hat V$ is the maximum value that $V$ can attain, and $\phi$ is the phase angle. Such a voltage is usually said to be 60-cycle, since in 1 second the voltage goes through 60 oscillations. The root-mean-square voltage, usually denoted by $V_{\text{rms}}$, is defined to be the square root of the average of $V^2$. Hence
$$V_{\text{rms}} = \sqrt{\int_\phi^{1+\phi}\left(\hat V\sin(120\pi t+\phi)\right)^2dt}.$$
A good measure of how much heat a given voltage can produce is given by $V_{\text{rms}}$.

(a) Compute the average voltage over 1 second.

(b) Compute the average voltage over $1/60$ of a second.

(c) Show that $V_{\text{rms}} = \frac{\hat V\sqrt2}{2}$ by computing the integral for $V_{\text{rms}}$. Hint: $\int\sin^2t\,dt = -\frac12\cos t\sin t+\frac12t+C$.

(d) If the $V_{\text{rms}}$ for household current is usually 120 volts, what is the value $\hat V$ in this case?

## Hint

Over a whole number of cycles, $\sin$ averages to $0$ and $\sin^2$ averages to $\frac12$.

## Solution

(a) Over 1 second there are exactly 60 full cycles, so the average of $\sin(120\pi t+\phi)$ is $0$:
$$\bar V = \int_0^1\hat V\sin(120\pi t+\phi)\,dt = 0.$$
(Here and below the average over an interval of length $L$ is $\frac1L\int$.)

(b) $1/60$ second is also exactly one full cycle, so $\bar V = 0$ there as well.

(c) With $u = 120\pi t+\phi$, $dt = \frac{du}{120\pi}$, and over 1 second $u$ runs through $60$ full periods ($120\pi$ in length):
$$V_{\text{rms}}^2 = \int_0^1\hat V^2\sin^2(120\pi t+\phi)\,dt = \frac{\hat V^2}{120\pi}\int_0^{120\pi}\sin^2u\,du = \frac{\hat V^2}{120\pi}\cdot 60\pi = \frac{\hat V^2}{2}.$$
Hence $V_{\text{rms}} = \frac{\hat V}{\sqrt2} = \frac{\hat V\sqrt2}{2}$.

(d) $120 = \frac{\hat V}{\sqrt2}$ gives $\boxed{\hat V = 120\sqrt2\approx 169.7\text{ volts}}$.
