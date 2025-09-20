import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Send, Sparkles, Zap } from 'lucide-react';

const RequirementsInput = ({ onSubmit, isLoading = false }) => {
  const [requirements, setRequirements] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const templates = [
    {
      id: 'react-component',
      name: 'React Component',
      description: 'Create a reusable React component',
      example: 'Create a responsive navigation bar component with dropdown menus'
    },
    {
      id: 'api-endpoint',
      name: 'API Endpoint',
      description: 'Build a REST API endpoint',
      example: 'Create a user authentication API with JWT tokens'
    },
    {
      id: 'data-processing',
      name: 'Data Processing',
      description: 'Process and transform data',
      example: 'Parse CSV data and generate analytics dashboard'
    },
    {
      id: 'ui-layout',
      name: 'UI Layout',
      description: 'Design user interface layouts',
      example: 'Create a modern dashboard layout with sidebar and main content area'
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (requirements.trim() && onSubmit) {
      onSubmit(requirements.trim());
    }
  };

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template);
    setRequirements(template.example);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5" />
          Project Requirements
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h4 className="text-sm font-medium mb-2">Quick Templates</h4>
          <div className="grid grid-cols-2 gap-2">
            {templates.map((template) => (
              <Button
                key={template.id}
                variant={selectedTemplate?.id === template.id ? "default" : "outline"}
                size="sm"
                onClick={() => handleTemplateSelect(template)}
                className="justify-start h-auto p-3"
              >
                <div className="text-left">
                  <div className="font-medium">{template.name}</div>
                  <div className="text-xs text-muted-foreground">{template.description}</div>
                </div>
              </Button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Textarea
              placeholder="Describe what you want to build... Be specific about features, styling, and functionality."
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              className="min-h-[120px]"
              disabled={isLoading}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                <Zap className="h-3 w-3 mr-1" />
                AI-Powered
              </Badge>
              <span className="text-xs text-muted-foreground">
                {requirements.length}/1000 characters
              </span>
            </div>
            
            <Button 
              type="submit" 
              disabled={!requirements.trim() || isLoading}
              className="min-w-[120px]"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Generating...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  Generate Code
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default RequirementsInput;

