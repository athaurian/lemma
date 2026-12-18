---
id: "calc1-notes-varberg-calculus-c0268-q305"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.5"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps55"
question_number: 54
question_label: "54"
language: "en"
topics:
  - "definite-integrals"
  - "integral-applications"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q305.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 312 / book p. 307)"
---

## Problem

Household electric current can be modeled by the voltage $V = \hat{V}\sin(120\pi t+\phi)$, where $t$ is measured in seconds, $\hat{V}$ is the maximum value that $V$ can attain, and $\phi$ is the phase angle. Such a voltage is usually said to be $60$-cycle, since in $1$ second the voltage goes through $60$ oscillations. The root-mean-square voltage, usually denoted by $V_{\text{rms}}$, is defined to be the square root of the average of $V^2$. Hence

$$V_{\text{rms}} = \sqrt{\frac{1}{1}\int_{\phi}^{1+\phi}\left(\hat{V}\sin(120\pi t+\phi)\right)^2dt}.$$

A good measure of how much heat a given voltage can produce is given by $V_{\text{rms}}$.

(a) Compute the average voltage over $1$ second.

(b) Compute the average voltage over $1/60$ of a second.

(c) Show that $V_{\text{rms}} = \frac{\hat{V}\sqrt2}{2}$ by computing the integral for $V_{\text{rms}}$. Hint: $\int\sin^2 t\,dt = -\frac12\cos t\sin t+\frac12 t+C$.

(d) If the $V_{\text{rms}}$ for household current is usually $120$ volts, what is the value $\hat{V}$ in this case?

## Hint

Use the half-angle identity $\sin^2\theta = \frac{1-\cos 2\theta}{2}$ for the average of $V^2$.

## Solution

(a) Over one second there are exactly $60$ full periods of the sine, so its average is $\boxed{0}$.

(b) Over $\frac{1}{60}$ second there is exactly one full period, so the average is again $\boxed{0}$.

(c) With $\theta = 120\pi t+\phi$ and $dt = \frac{d\theta}{120\pi}$, over one period

$$\frac{1}{\pi/60}\int_0^{\pi/60}\hat{V}^2\sin^2(120\pi t+\phi)\,dt = \frac{\hat{V}^2}{2\pi}\int_{\phi}^{\phi+2\pi}\sin^2\theta\,d\theta = \hat{V}^2\cdot\frac12,$$

where $\int \sin^2\theta\,d\theta = \frac{\theta}{2}-\frac{\sin 2\theta}{4}$ was used (equivalently the hint). Therefore

$$V_{\text{rms}} = \sqrt{\frac{\hat{V}^2}{2}} = \frac{\hat{V}}{\sqrt2} = \boxed{\frac{\hat{V}\sqrt2}{2}}.$$

(d) $\hat{V} = \boxed{120\sqrt2} \approx 169.7$ volts.
