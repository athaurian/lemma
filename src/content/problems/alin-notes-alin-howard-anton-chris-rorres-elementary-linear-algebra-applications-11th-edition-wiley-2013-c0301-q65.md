---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q65"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 17"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 314
    excerpt: "(Calculus required) Let $D^2: C^\\infty(-\\infty,\\infty)\\to C^\\infty(-\\infty,\\infty)$ be the operator that maps a function into its second derivative."
has_diagram: false
---

## Problem

(Calculus required) Let $D^2: C^{\infty}\to C^{\infty}$ be the linear operator in Exercise 17. Show that if $\omega$ is a positive constant, then $\sinh\sqrt{\omega}\,x$ and $\cosh\sqrt{\omega}\,x$ are eigenvectors of $D^2$, and find their corresponding eigenvalues.

## Hint

Differentiate twice using $(\sinh u)'=u'\cosh u$ and $(\cosh u)'=u'\sinh u$.

## Solution

By the chain rule, with $\omega>0$,

$$\frac{d}{dx}\sinh\bigl(\sqrt{\omega}\,x\bigr)=\sqrt{\omega}\,\cosh\bigl(\sqrt{\omega}\,x\bigr),\qquad \frac{d^2}{dx^2}\sinh\bigl(\sqrt{\omega}\,x\bigr)=\omega\sinh\bigl(\sqrt{\omega}\,x\bigr),$$

and

$$\frac{d}{dx}\cosh\bigl(\sqrt{\omega}\,x\bigr)=\sqrt{\omega}\,\sinh\bigl(\sqrt{\omega}\,x\bigr),\qquad \frac{d^2}{dx^2}\cosh\bigl(\sqrt{\omega}\,x\bigr)=\omega\cosh\bigl(\sqrt{\omega}\,x\bigr).$$

Both $\sinh\sqrt{\omega}\,x$ and $\cosh\sqrt{\omega}\,x$ are nonzero functions, so each is an eigenvector of $D^2$ with corresponding eigenvalue $\omega$. Compare Exercise 17, where $\sin$ and $\cos$ gave the eigenvalue $-\omega$.
