import { useState } from 'react';

export interface PMCPaper {
  id: string;
  title: string;
  abstractText: string;
  authorString: string;
  firstPublicationDate: string;
}

export const useEuropePMC = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [papers, setPapers] = useState<PMCPaper[]>([]);

  const searchPapers = async (query: string) => {
    setLoading(true);
    setError(null);
    try {
      // Europe PMC API requires query format and sort_date:y for recent papers
      const url = `https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=${encodeURIComponent(query + ' sort_date:y')}&format=json&resultType=core&pageSize=5`;
      
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Failed to fetch from Europe PMC API');
      }
      
      const data = await response.json();
      
      const results: PMCPaper[] = data.resultList?.result?.map((item: any) => ({
        id: item.id,
        title: item.title,
        abstractText: item.abstractText || 'No abstract available for this paper.',
        authorString: item.authorString || 'Authors not listed',
        firstPublicationDate: item.firstPublicationDate || ''
      })) || [];
      
      setPapers(results);
      return results;
    } catch (err: any) {
      setError(err.message || 'Failed to fetch data');
      return [];
    } finally {
      setLoading(false);
    }
  };

  return { searchPapers, papers, loading, error };
};
