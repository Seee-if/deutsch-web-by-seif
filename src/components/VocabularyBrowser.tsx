import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Search, BookOpen, Zap, Hash } from "lucide-react";
import { lektionenData } from "@/data/vocabulary.js";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface VocabularyBrowserProps {
  onBack: () => void;
}

const VocabularyBrowser = ({ onBack }: VocabularyBrowserProps) => {
  const [searchQuery, setSearchQuery] = useState("");

  const getWordTypeIcon = (type: string) => {
    switch (type) {
      case 'noun':
        return <BookOpen className="w-3 h-3" />;
      case 'verb':
        return <Zap className="w-3 h-3" />;
      default:
        return <Hash className="w-3 h-3" />;
    }
  };

  const getWordTypeBadge = (type: string) => {
    const configs = {
      noun: { label: 'Nomen', className: 'bg-blue-500/20 text-blue-600 dark:text-blue-400 border-blue-500/30' },
      verb: { label: 'Verb', className: 'bg-green-500/20 text-green-600 dark:text-green-400 border-green-500/30' },
      other: { label: 'Andere', className: 'bg-purple-500/20 text-purple-600 dark:text-purple-400 border-purple-500/30' }
    };
    const config = configs[type as keyof typeof configs] || configs.other;
    return (
      <Badge variant="outline" className={`gap-1.5 ${config.className}`}>
        {getWordTypeIcon(type)}
        {config.label}
      </Badge>
    );
  };

  const filterWords = (words: any[], type: string) => {
    if (!searchQuery) return words;
    const query = searchQuery.toLowerCase();
    return words.filter(word => 
      word.deutsch?.toLowerCase().includes(query) || 
      word.arabisch?.toLowerCase().includes(query)
    );
  };

  const renderWordCard = (word: any, type: string) => (
    <div key={`${word.deutsch}-${word.arabisch}`} className="p-3 border border-border rounded-lg hover:bg-accent/10 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <p className="font-semibold text-foreground text-base">
              {word.deutsch}
            </p>
            {word.plural && (
              <span className="text-xs text-muted-foreground">
                ({word.plural})
              </span>
            )}
          </div>
          <p className="text-muted-foreground text-sm">
            {word.arabisch}
          </p>
        </div>
        {getWordTypeBadge(type)}
      </div>
    </div>
  );

  const renderLessonWords = (lesson: any) => {
    const dasWords = filterWords(lesson.das || [], 'noun');
    const derWords = filterWords(lesson.der || [], 'noun');
    const dieWords = filterWords(lesson.die || [], 'noun');
    const diePluralWords = filterWords(lesson.diePlural || [], 'noun');
    const verbenWords = filterWords(lesson.verben || [], 'verb');
    const adjWords = filterWords(lesson.adjektiveUndCo || [], 'other');

    const totalWords = dasWords.length + derWords.length + dieWords.length + 
                      diePluralWords.length + verbenWords.length + adjWords.length;

    if (totalWords === 0) return null;

    return (
      <AccordionItem key={lesson.lektion} value={`lesson-${lesson.lektion}`}>
        <AccordionTrigger className="hover:no-underline hover:bg-accent/10 px-4 rounded-lg transition-colors">
          <div className="flex items-center gap-3">
            <span className="text-lg font-bold text-primary">Lektion {lesson.lektion}</span>
            <Badge variant="secondary">{totalWords} Wörter</Badge>
          </div>
        </AccordionTrigger>
        <AccordionContent className="px-4 pt-4 space-y-4">
          {dasWords.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-muted-foreground mb-2">Das ({dasWords.length})</h4>
              <div className="space-y-2">
                {dasWords.map(word => renderWordCard(word, 'noun'))}
              </div>
            </div>
          )}
          {derWords.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-muted-foreground mb-2">Der ({derWords.length})</h4>
              <div className="space-y-2">
                {derWords.map(word => renderWordCard(word, 'noun'))}
              </div>
            </div>
          )}
          {dieWords.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-muted-foreground mb-2">Die ({dieWords.length})</h4>
              <div className="space-y-2">
                {dieWords.map(word => renderWordCard(word, 'noun'))}
              </div>
            </div>
          )}
          {diePluralWords.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-muted-foreground mb-2">Die (Plural) ({diePluralWords.length})</h4>
              <div className="space-y-2">
                {diePluralWords.map(word => renderWordCard(word, 'noun'))}
              </div>
            </div>
          )}
          {verbenWords.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-muted-foreground mb-2">Verben ({verbenWords.length})</h4>
              <div className="space-y-2">
                {verbenWords.map(word => renderWordCard(word, 'verb'))}
              </div>
            </div>
          )}
          {adjWords.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-muted-foreground mb-2">Adjektive & Co. ({adjWords.length})</h4>
              <div className="space-y-2">
                {adjWords.map(word => renderWordCard(word, 'other'))}
              </div>
            </div>
          )}
        </AccordionContent>
      </AccordionItem>
    );
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <Button
            variant="outline"
            size="icon"
            onClick={onBack}
            className="shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-foreground">Wörterbuch</h1>
            <p className="text-muted-foreground text-sm">Alle Wörter aus allen Lektionen</p>
          </div>
        </div>

        <Card className="p-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Suchen Sie nach deutschen oder arabischen Wörtern..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </Card>

        <Accordion type="single" collapsible className="space-y-2">
          {lektionenData.map(lesson => renderLessonWords(lesson))}
        </Accordion>
      </div>
    </div>
  );
};

export default VocabularyBrowser;
