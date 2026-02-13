'use client';

import { Card, CardBody, CardHeader, Skeleton } from '@heroui/react';

import { ServerInfo } from '../types';

import { useAuthConfig } from '@/app/hooks/useAuthConfig';
import useQuery from '@/app/hooks/useQuery';

export default function EnvironmentInfo() {
  const { config: envInfo, isLoading } = useAuthConfig();
  const { data: serverInfo, isLoading: isLoadingServerInfo } = useQuery<ServerInfo>('/api/info');

  return (
    <Card className="p-4">
      <CardHeader>
        <h2 className="text-xl font-semibold">Environment Information</h2>
      </CardHeader>
      <CardBody>
        <div className="space-y-4">
          <div>
            <span className="block text-sm font-medium mb-1">Authentication</span>
            {isLoading ? (
              <Skeleton className="h-5 w-20 rounded-lg" />
            ) : (
              <p className="text-sm text-gray-600">{envInfo?.authRequired ? 'Enabled' : 'Disabled'}</p>
            )}
          </div>
          <div>
            <span className="block text-sm font-medium mb-1">Server Cache</span>
            {isLoading ? (
              <Skeleton className="h-5 w-20 rounded-lg" />
            ) : (
              <p className="text-sm text-gray-600">{envInfo?.serverCache ? 'Enabled' : 'Disabled'}</p>
            )}
          </div>
          <div>
            <span className="block text-sm font-medium mb-1">Data Storage</span>
            {isLoading ? (
              <Skeleton className="h-5 w-20 rounded-lg" />
            ) : (
              <p className="text-sm text-gray-600">{envInfo?.dataStorage || 'fs'}</p>
            )}
          </div>
          {envInfo?.s3Endpoint && (
            <div>
              <span className="block text-sm font-medium mb-1">S3 Storage</span>
              <p className="text-sm text-gray-600">Endpoint: {envInfo.s3Endpoint}</p>
              <p className="text-sm text-gray-600">Bucket: {envInfo.s3Bucket}</p>
            </div>
          )}

          {/* Storage Statistics */}
          <div className="pt-4 border-t border-gray-200">
            <h3 className="text-lg font-semibold mb-3">Storage Statistics</h3>
            <div className="space-y-3">
              <div>
                <span className="block text-sm font-medium mb-1">Total Data Folder Size</span>
                {isLoadingServerInfo ? (
                  <Skeleton className="h-5 w-24 rounded-lg" />
                ) : (
                  <p className="text-sm text-gray-600">{serverInfo?.dataFolderSizeinMB || 'N/A'}</p>
                )}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="block text-sm font-medium mb-1">Results Folder Size</span>
                  {isLoadingServerInfo ? (
                    <Skeleton className="h-5 w-20 rounded-lg" />
                  ) : (
                    <p className="text-sm text-gray-600">{serverInfo?.resultsFolderSizeinMB || 'N/A'}</p>
                  )}
                </div>
                <div>
                  <span className="block text-sm font-medium mb-1">Number of Results</span>
                  {isLoadingServerInfo ? (
                    <Skeleton className="h-5 w-16 rounded-lg" />
                  ) : (
                    <p className="text-sm text-gray-600">{serverInfo?.numOfResults || 0}</p>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="block text-sm font-medium mb-1">Reports Folder Size</span>
                  {isLoadingServerInfo ? (
                    <Skeleton className="h-5 w-20 rounded-lg" />
                  ) : (
                    <p className="text-sm text-gray-600">{serverInfo?.reportsFolderSizeinMB || 'N/A'}</p>
                  )}
                </div>
                <div>
                  <span className="block text-sm font-medium mb-1">Number of Reports</span>
                  {isLoadingServerInfo ? (
                    <Skeleton className="h-5 w-16 rounded-lg" />
                  ) : (
                    <p className="text-sm text-gray-600">{serverInfo?.numOfReports || 0}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
