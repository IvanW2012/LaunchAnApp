'use client';

import { useState, useEffect, FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Header } from "@/components/layout/Header";
import { supabase } from "@/lib/supabase/client";
import type { Database } from "@/types/database";

type LaunchAnAppRow = Database['public']['Tables']['LaunchAnApp']['Row'];
type LaunchAnAppInsert = Database['public']['Tables']['LaunchAnApp']['Insert'];

export default function Home() {
  const [numberInput, setNumberInput] = useState<string>('');
  const [tableData, setTableData] = useState<LaunchAnAppRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch initial data and set up real-time subscription
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const { data, error } = await supabase
          .from('LaunchAnApp')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        if (data) setTableData(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch data');
        console.error('Error fetching data:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();

    // Set up real-time subscription
    const channel = supabase
      .channel('LaunchAnApp-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'LaunchAnApp',
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setTableData((prev) => [payload.new as LaunchAnAppRow, ...prev]);
          } else if (payload.eventType === 'UPDATE') {
            setTableData((prev) =>
              prev.map((row) =>
                row.id === payload.new.id ? (payload.new as LaunchAnAppRow) : row
              )
            );
          } else if (payload.eventType === 'DELETE') {
            setTableData((prev) => prev.filter((row) => row.id !== payload.old.id));
          }
        }
      )
      .subscribe();

    // Cleanup subscription on unmount
    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const numberValue = parseFloat(numberInput);
    if (isNaN(numberValue)) {
      setError('Please enter a valid number');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const insertData: LaunchAnAppInsert = { number_input: numberValue };
      const { error } = await supabase
        .from('LaunchAnApp')
        // @ts-expect-error - Supabase type inference issue with table names
        .insert([insertData]);

      if (error) throw error;
      
      // Clear input on success
      setNumberInput('');
    } catch (err: any) {
      // Provide more helpful error messages
      if (err?.code === '42501') {
        setError('Permission denied: Row Level Security policy violation. Please check your Supabase RLS policies.');
      } else if (err?.code === 'PGRST301' || err?.status === 401) {
        setError('Unauthorized: Check your Supabase credentials and RLS policies.');
      } else {
        setError(err instanceof Error ? err.message : 'Failed to submit number');
      }
      console.error('Error submitting data:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 mb-4 text-center">
            Welcome to LaunchAnApp
          </h1>
          <p className="text-xl text-gray-600 mb-12 text-center">
            Enter a number to add it to the database
          </p>

          {/* Number Input Form */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <form onSubmit={handleSubmit} className="flex gap-4">
              <div className="flex-1">
                <label htmlFor="number-input" className="block text-sm font-medium text-gray-700 mb-2">
                  Number Input
                </label>
                <input
                  id="number-input"
                  type="number"
                  step="any"
                  value={numberInput}
                  onChange={(e) => setNumberInput(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  placeholder="Enter a number"
                  required
                  disabled={isSubmitting}
                />
              </div>
              <div className="flex items-end">
                <Button
                  type="submit"
                  variant="primary"
                  disabled={isSubmitting}
                  className={isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit'}
                </Button>
              </div>
            </form>
            {error && (
              <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                {error}
              </div>
            )}
          </div>

          {/* Table Display */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              LaunchAnApp Table
            </h2>
            {isLoading ? (
              <div className="text-center py-8 text-gray-600">Loading...</div>
            ) : tableData.length === 0 ? (
              <div className="text-center py-8 text-gray-600">
                No data available. Submit a number to get started!
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Created At
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Number Input
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {tableData.map((row) => (
                      <tr key={row.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {row.id}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {new Date(row.created_at).toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {row.number_input}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
