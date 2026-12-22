// Math question generator by grade level
export class MathEngine {
  static generateQuestion(grade) {
    const generators = {
      1: this.grade1,
      2: this.grade2,
      3: this.grade3,
      4: this.grade4,
      5: this.grade5,
      6: this.grade6,
      7: this.grade7,
      8: this.grade8,
      9: this.grade9,
      10: this.grade10,
      11: this.grade11,
      12: this.grade12,
    };

    return generators[grade] ? generators[grade]() : this.grade1();
  }

  static isCorrect(question, raw) {
    if (typeof raw !== 'string' || !raw.trim()) return false;
    const value = Number(raw);
    if (!Number.isFinite(value)) return false;
    const tolerance = question.tolerance ?? 0;
    return Math.abs(value - question.answer) <= tolerance;
  }

  static grade1() {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    return {
      question: `${a} + ${b} = ?`,
      answer: a + b,
      type: 'input'
    };
  }

  static grade2() {
    const a = Math.floor(Math.random() * 20) + 1;
    const b = Math.floor(Math.random() * 20) + 1;
    const op = Math.random() > 0.5 ? '+' : '-';
    if (op === '+') {
      return { question: `${a} + ${b} = ?`, answer: a + b, type: 'input' };
    } else {
      const max = Math.max(a, b);
      const min = Math.min(a, b);
      return { question: `${max} - ${min} = ?`, answer: max - min, type: 'input' };
    }
  }

  static grade3() {
    const a = Math.floor(Math.random() * 12) + 1;
    const b = Math.floor(Math.random() * 12) + 1;
    return {
      question: `${a} × ${b} = ?`,
      answer: a * b,
      type: 'input'
    };
  }

  static grade4() {
    const b = Math.floor(Math.random() * 10) + 2;
    const result = Math.floor(Math.random() * 10) + 1;
    const a = b * result;
    return {
      question: `${a} ÷ ${b} = ?`,
      answer: result,
      type: 'input'
    };
  }

  static grade5() {
    const a = Math.floor(Math.random() * 50) + 10;
    const b = Math.floor(Math.random() * 50) + 10;
    return {
      question: `${a} + ${b} = ?`,
      answer: a + b,
      type: 'input'
    };
  }

  static grade6() {
    const a = Math.floor(Math.random() * 20) + 1;
    return {
      question: `What is 20% of ${a * 5}?`,
      answer: a,
      type: 'input'
    };
  }

  static grade7() {
    const x = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 20) + 1;
    const result = 2 * x + b;
    return {
      question: `Solve for x: 2x + ${b} = ${result}`,
      answer: x,
      type: 'input'
    };
  }

  static grade8() {
    const a = Math.floor(Math.random() * 5) + 2;
    return {
      question: `${a}² = ?`,
      answer: a * a,
      type: 'input'
    };
  }

  static grade9() {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    const c = a * b;
    return {
      question: `Factor: x² + ${a + b}x + ${c} = (x + ${a})(x + ?)`,
      answer: b,
      type: 'input'
    };
  }

  static grade10() {
    const m = Math.floor(Math.random() * 5) + 1;
    const b = Math.floor(Math.random() * 10) - 5;
    const x = Math.floor(Math.random() * 5) + 1;
    const y = m * x + b;
    return {
      question: `If y = ${m}x + ${b}, what is y when x = ${x}?`,
      answer: y,
      type: 'input'
    };
  }

  static grade11() {
    const angle = [30, 45, 60][Math.floor(Math.random() * 3)];
    const answers = { 30: 0.5, 45: 0.707, 60: 0.866 };
    return {
      question: `sin(${angle}°) ≈ ? (round to 3 decimals)`,
      answer: answers[angle],
      tolerance: 0.0005,
      type: 'input'
    };
  }

  static grade12() {
    const a = Math.floor(Math.random() * 5) + 1;
    return {
      question: `Derivative of ${a}x³ is ?x²`,
      answer: a * 3,
      type: 'input'
    };
  }
}
