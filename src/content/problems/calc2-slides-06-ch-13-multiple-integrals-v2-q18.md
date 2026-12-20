---
id: "calc2-slides-06-ch-13-multiple-integrals-v2-q18"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06-Ch 13 Multiple Integrals"
paper_slug: "calc2-slides-06-ch-13-multiple-integrals-v2"
question_number: 18
question_label: "Example 4 (Section 13.8)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-13-multiple-integrals-v2-q18.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/7. Integral Lipat/06-Ch 13 Multiple Integrals-v2.pdf (pp. 56-57)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Find the volume and center of mass of the homogeneous solid $S$ that is bounded above by the sphere $\rho=a$ and below by the cone $\phi=\alpha$, where $a$ and $\alpha$ are constants (Figure 9).

## Hint

Use spherical coordinates with volume element $\rho^2\sin\phi\,d\rho\,d\theta\,d\phi$. The solid is $0\le\rho\le a$, $0\le\theta\le 2\pi$, $0\le\phi\le\alpha$.

## Solution

The volume $V$ is given by
$$V = \int_0^\alpha\int_0^{2\pi}\int_0^a\rho^2\sin\phi\,d\rho\,d\theta\,d\phi = \int_0^\alpha\int_0^{2\pi}\left(\frac{a^3}{3}\right)\sin\phi\,d\theta\,d\phi = \frac{2\pi a^3}{3}\int_0^\alpha\sin\phi\,d\phi = \frac{2\pi a^3}{3}(1-\cos\alpha).$$
It follows that the mass $m$ of the solid is
$$m = kV = \frac{2\pi a^3k}{3}(1-\cos\alpha),$$
where $k$ is the constant density.

From symmetry, the center of mass is on the $z$-axis, so $\bar x=\bar y=0$. To find $\bar z$, we first calculate $M_{xy}$:
$$M_{xy} = \iiint_S kz\,dV = \int_0^\alpha\int_0^{2\pi}\int_0^a k(\rho\cos\phi)\rho^2\sin\phi\,d\rho\,d\theta\,d\phi = \int_0^\alpha\int_0^{2\pi}\int_0^a k\rho^3\sin\phi\cos\phi\,d\rho\,d\theta\,d\phi$$
$$= \int_0^\alpha\int_0^{2\pi}\frac{1}{4}ka^4\sin\phi\cos\phi\,d\theta\,d\phi = \int_0^\alpha\frac{1}{2}\pi ka^4\sin\phi\cos\phi\,d\phi = \frac{1}{4}\pi a^4k\sin^2\alpha.$$
Thus,
$$\bar z = \frac{\frac{1}{4}\pi a^4k\sin^2\alpha}{\frac{2}{3}\pi a^3k(1-\cos\alpha)} = \frac{3a\sin^2\alpha}{8(1-\cos\alpha)} = \frac{3}{8}a(1+\cos\alpha).$$
