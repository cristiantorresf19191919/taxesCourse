'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, ArrowRight, Trophy, Lightbulb } from 'lucide-react';
import { AbbreviationText } from './Abbreviation';
import type { AbbreviationLang } from './Abbreviation';

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  caseStudy?: string;
}

interface InteractiveQuizProps {
  questions: QuizQuestion[];
  language: AbbreviationLang;
  title?: string;
}

export function InteractiveQuiz({ questions, language, title }: InteractiveQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const question = questions[currentQuestion];
  const isCorrect = selectedAnswer === question.correctAnswer;

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) return; // Prevent changing answer
    
    setSelectedAnswer(index);
    setShowExplanation(true);
    if (index === question.correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setCompleted(true);
    }
  };

  if (completed) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 border-2 border-green-200 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="mb-4 sm:mb-6"
        >
          <Trophy className="w-16 h-16 sm:w-20 sm:h-20 text-yellow-500 mx-auto mb-3 sm:mb-4" />
        </motion.div>
        <h3 className="text-xl sm:text-2xl font-display font-bold text-gray-900 mb-2">
          {language === 'en' ? 'Quiz Complete!' : '¡Cuestionario Completado!'}
        </h3>
        <p className="text-base sm:text-lg text-gray-600 mb-4 sm:mb-6">
          {language === 'en' 
            ? `You scored ${score} out of ${questions.length} (${percentage}%)`
            : `Obtuviste ${score} de ${questions.length} (${percentage}%)`}
        </p>
        <button
          onClick={() => {
            setCurrentQuestion(0);
            setSelectedAnswer(null);
            setShowExplanation(false);
            setScore(0);
            setCompleted(false);
          }}
          className="px-5 sm:px-6 py-2.5 sm:py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors text-sm sm:text-base"
        >
          {language === 'en' ? 'Retake Quiz' : 'Repetir Cuestionario'}
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 border border-gray-200 shadow-lg w-full min-w-0"
    >
      {title && (
        <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-gray-200 flex-wrap">
          <div className="p-1.5 sm:p-2 rounded-xl bg-purple-100 text-purple-600 shrink-0">
            <Lightbulb size={20} className="sm:w-[22px] sm:h-[22px]" />
          </div>
          <h3 className="text-lg sm:text-xl font-display font-bold text-gray-900">{title}</h3>
        </div>
      )}

      {/* Progress */}
      <div className="mb-4 sm:mb-6">
        <div className="flex justify-between text-xs sm:text-sm text-gray-600 mb-2">
          <span>
            {language === 'en' ? 'Question' : 'Pregunta'} {currentQuestion + 1} {language === 'en' ? 'of' : 'de'} {questions.length}
          </span>
          <span>
            {language === 'en' ? 'Score' : 'Puntuación'}: {score}/{currentQuestion + (selectedAnswer !== null ? 1 : 0)}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${((currentQuestion + (selectedAnswer !== null ? 1 : 0)) / questions.length) * 100}%` }}
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
          />
        </div>
      </div>

      {/* Case Study */}
      {question.caseStudy && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-4 sm:mb-6 p-3 sm:p-4 bg-blue-50 border-l-4 border-blue-500 rounded-lg"
        >
          <p className="text-xs sm:text-sm font-semibold text-blue-900 mb-2">
            {language === 'en' ? '📋 Case Study' : '📋 Estudio de Caso'}
          </p>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
            <AbbreviationText text={question.caseStudy} language={language} />
          </p>
        </motion.div>
      )}

      {/* Question */}
      <motion.h4
        key={currentQuestion}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-base sm:text-lg font-semibold text-gray-900 mb-4 sm:mb-6"
      >
        <AbbreviationText text={question.question} language={language} />
      </motion.h4>

      {/* Options */}
      <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === index;
          const isCorrectOption = index === question.correctAnswer;
          const showResult = showExplanation && (isSelected || isCorrectOption);

          return (
            <motion.button
              key={index}
              onClick={() => handleAnswer(index)}
              disabled={selectedAnswer !== null}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`w-full text-left p-3 sm:p-4 rounded-xl border-2 transition-all ${
                showResult
                  ? isCorrectOption
                    ? 'bg-green-50 dark:bg-green-900/30 border-green-500 dark:border-green-400 text-green-900 dark:text-green-100'
                    : isSelected
                    ? 'bg-red-50 dark:bg-red-900/30 border-red-500 dark:border-red-400 text-red-900 dark:text-red-100'
                    : 'bg-gray-50 dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-700 dark:text-slate-300'
                  : isSelected
                  ? 'bg-blue-50 dark:bg-blue-900/30 border-blue-500 dark:border-blue-400 text-blue-900 dark:text-blue-100'
                  : 'bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-700 dark:text-slate-300 hover:border-blue-300 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20'
              } ${selectedAnswer !== null ? 'cursor-default' : 'cursor-pointer'}`}
            >
              <div className="flex items-center gap-2 sm:gap-3">
                <div
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center font-bold text-xs sm:text-sm shrink-0 ${
                    showResult
                      ? isCorrectOption
                        ? 'bg-green-500 dark:bg-green-600 text-white'
                        : isSelected
                        ? 'bg-red-500 dark:bg-red-600 text-white'
                        : 'bg-gray-300 dark:bg-slate-700 text-gray-600 dark:text-slate-400'
                      : isSelected
                      ? 'bg-blue-500 dark:bg-blue-600 text-white'
                      : 'bg-gray-200 dark:bg-slate-700 text-gray-600 dark:text-slate-400'
                  }`}
                >
                  {showResult && isCorrectOption ? (
                    <CheckCircle size={18} />
                  ) : showResult && isSelected ? (
                    <XCircle size={18} />
                  ) : (
                    String.fromCharCode(65 + index)
                  )}
                </div>
                <span className="flex-1 min-w-0 text-sm sm:text-base">
                  <AbbreviationText text={option} language={language} />
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Explanation */}
      <AnimatePresence>
        {showExplanation && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`mb-4 sm:mb-6 p-3 sm:p-4 rounded-xl border-l-4 ${
              isCorrect
                ? 'bg-green-50 border-green-500'
                : 'bg-amber-50 border-amber-500'
            }`}
          >
            <div className="flex items-start gap-3">
              {isCorrect ? (
                <CheckCircle className="text-green-600 shrink-0 mt-0.5" size={20} />
              ) : (
                <XCircle className="text-amber-600 shrink-0 mt-0.5" size={20} />
              )}
              <div>
                <p className={`font-semibold mb-1 ${isCorrect ? 'text-green-900' : 'text-amber-900'}`}>
                  {isCorrect
                    ? language === 'en'
                      ? '✓ Correct!'
                      : '✓ ¡Correcto!'
                    : language === 'en'
                    ? '✗ Incorrect'
                    : '✗ Incorrecto'}
                </p>
                <p className={`text-sm leading-relaxed ${isCorrect ? 'text-green-800' : 'text-amber-800'}`}>
                  <AbbreviationText text={question.explanation} language={language} />
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Next Button */}
      {showExplanation && (
          <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={handleNext}
          className="w-full py-2.5 sm:py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2 text-sm sm:text-base"
        >
          {currentQuestion < questions.length - 1
            ? language === 'en'
              ? 'Next Question'
              : 'Siguiente Pregunta'
            : language === 'en'
            ? 'View Results'
            : 'Ver Resultados'}
          <ArrowRight size={18} />
        </motion.button>
      )}
    </motion.div>
  );
}
