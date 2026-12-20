---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q725"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 25
question_label: "8.1 Exercise 25"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 436)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Section 1.4, we worked very hard to prove that $\lim_{x\to 0}\frac{\sin x}{x}=1$; l'Hôpital's Rule allows us to show this in one line. However, even if we had l'Hôpital's Rule, say at the end of Section 1.3, it would not have helped us. Explain why. (We really did need to establish $\lim_{x\to 0}\frac{\sin x}{x}=1$ the way we did in Section 1.4.)

## Hint

Ask what the derivative of $\sin x$ is and how that derivative was proved.

## Solution

Applying l'Hôpital's Rule to $\frac{\sin x}{x}$ requires the derivative $(\sin x)'=\cos x$, and that derivative is itself proved from the difference quotient

$$\frac{\sin(x+h)-\sin x}{h}=\sin x\cdot\frac{\cos h-1}{h}+\cos x\cdot\frac{\sin h}{h},$$

which depends on knowing $\lim_{h\to 0}\frac{\sin h}{h}=1$ (and $\lim_{h\to 0}\frac{\cos h-1}{h}=0$) in advance. At the end of Section 1.3 those limits had not been established, so using l'Hôpital's Rule would have been circular reasoning. The limit had to be proved first, as was done in Section 1.4.

$$\boxed{\text{l'Hôpital's Rule would be circular here}}$$